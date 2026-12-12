import 'server-only';

export function memoryStore() {
  const files = new Map();
  let revision = 0;
  const write = (path, value) => files.set(path, { value: structuredClone(value), etag: String(++revision) });
  const matching = (prefix) => [...files.keys()].filter((path) => path.startsWith(prefix)).sort();

  return {
    kind: 'synthetic',
    async read(path) { return structuredClone(files.get(path)) ?? null; },
    async create(path, value) {
      if (files.has(path)) return false;
      write(path, value);
      return true;
    },
    async compareAndSet(path, etag, value) {
      if (!files.has(path) || files.get(path).etag !== etag) return false;
      write(path, value);
      return true;
    },
    async *list(prefix) {
      yield* matching(prefix);
    },
    async listPage(prefix, { cursor = '', limit = 200 } = {}) {
      const ordered = matching(prefix).filter((path) => path > cursor);
      const paths = ordered.slice(0, limit);
      return { paths, cursor: ordered.length > limit ? paths.at(-1) : undefined };
    },
  };
}
