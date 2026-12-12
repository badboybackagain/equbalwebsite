import 'server-only';
import { get, put, list, BlobAccessError, BlobNotFoundError, BlobPreconditionFailedError, BlobStoreNotFoundError, BlobStoreSuspendedError } from '@vercel/blob';
import { memoryStore } from './memory.js';

import { createFileStore, filePath } from './file-store.js';
import { StorageError } from './storage-error.js';
export { StorageError };

function errorCode(error) {
  if (error instanceof BlobAccessError || error.name === 'BlobOidcEnvironmentNotAllowedError') return 'authentication';
  if (error instanceof BlobStoreNotFoundError || error instanceof BlobStoreSuspendedError) return 'configuration';
  return 'unavailable';
}

export function storeConfig(env) {
  const token = env.BLOB_READ_WRITE_TOKEN;
  // The provider accepts both store_<id> and bare IDs. Compare only the bare identity.
  const oidcStore = env.BLOB_STORE_ID?.replace(/^store_/, '');
  const tokenStore = token?.split('_')[3];
  const expected = env.EQBAL_PRODUCTION_BLOB_STORE_ID?.replace(/^store_/, '');
  const production = env.VERCEL_ENV === 'production';
  const deployed = env.VERCEL === '1' || Boolean(env.VERCEL_ENV);
  if (env.EQBAL_LOCAL_TEST_STORE) {
    if (env.EQBAL_LOCAL_TEST_STORE !== 'memory' || deployed || token || oidcStore || env.VERCEL_OIDC_TOKEN) throw new StorageError('configuration');
    return { kind: 'synthetic' };
  }
  const actual = oidcStore || tokenStore;
  if (!actual || (token && (!tokenStore || (oidcStore && tokenStore !== oidcStore)))) throw new StorageError('configuration');
  if (!expected || (production && actual !== expected) || (!production && actual === expected)) throw new StorageError('configuration');
  return { kind: production ? 'production' : 'isolated', storeId: actual, auth: oidcStore ? { storeId: oidcStore } : { token } };
}

export function createBlobStore({ kind, storeId, auth }) {
  const options = () => ({ ...auth, abortSignal: AbortSignal.timeout(8000) });
  const emptyConflict = /blob already exists/i;

  async function listPage(prefix, { limit = 200, cursor } = {}) {
    let page;
    try {
      page = await list({ ...options(), prefix, limit, cursor });
    } catch (error) {
      throw new StorageError(errorCode(error), { cause: error });
    }
    if (page.hasMore && (!page.cursor || page.cursor === cursor)) throw new StorageError('unavailable');
    return { paths: page.blobs.map(({ pathname }) => pathname), cursor: page.hasMore ? page.cursor : undefined };
  }

  async function write(path, value, { etag, ttlDays } = {}) {
    try {
      await put(path, JSON.stringify(value), {
        ...options(), access: 'private', addRandomSuffix: false, contentType: 'application/json',
        ...(etag ? { ifMatch: etag } : { allowOverwrite: false }),
        ...(ttlDays ? { ttlDays } : {}),
      });
      return true;
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError || (!etag && emptyConflict.test(error.message))) return false;
      throw new StorageError(errorCode(error), { cause: error });
    }
  }

  return {
    kind,
    storeId,
    async read(path) {
      let result;
      let body;
      try {
        result = await get(path, { ...options(), access: 'private', useCache: false });
        if (!result) return null;
        if (!result.stream || !result.blob.etag) throw new StorageError('unavailable');
        body = await new Response(result.stream).text();
      } catch (error) {
        if (error instanceof BlobNotFoundError) return null;
        throw error instanceof StorageError ? error : new StorageError(errorCode(error), { cause: error });
      }
      try {
        return { value: JSON.parse(body), etag: result.blob.etag };
      } catch (error) {
        const bad = new StorageError('invalid-json', { cause: error });
        bad.etag = result.blob.etag;
        throw bad;
      }
    },
    create(path, value, options) { return write(path, value, options); },
    compareAndSet(path, etag, value, options) {
      if (typeof etag !== 'string' || !etag) throw new StorageError('configuration');
      return write(path, value, { ...options, etag });
    },
    listPage,
    async *list(prefix) {
      let cursor;
      do {
        const page = await listPage(prefix, { cursor });
        yield* page.paths;
        cursor = page.cursor;
      } while (cursor);
    },
  };
}

export function getStore() {
  const env = process.env;
  if (env.LEADS_FILE_PATH || env.EQBAL_DATA_ENV || (env.NODE_ENV === 'development' && !env.EQBAL_LOCAL_TEST_STORE && !env.BLOB_STORE_ID && !env.BLOB_READ_WRITE_TOKEN)) {
    if (env.EQBAL_DATA_ENV && !['local', 'staging', 'production'].includes(env.EQBAL_DATA_ENV)) throw new StorageError('configuration');
    const local = env.EQBAL_DATA_ENV === 'local' || (!env.EQBAL_DATA_ENV && env.NODE_ENV === 'development');
    if (local && env.NODE_ENV === 'production' && !/^http:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?$/.test(env.SITE_URL || '')) {
      throw new StorageError('configuration');
    }
    return createFileStore(filePath(env), { hosted: !local, local });
  }
  const config = storeConfig(env);
  if (config.kind !== 'synthetic') return createBlobStore(config);
  const key = Symbol.for('eqbal.synthetic-lead-storage');
  return globalThis[key] ??= memoryStore();
}
