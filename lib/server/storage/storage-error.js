export class StorageError extends Error {
  constructor(code, options) {
    super('Private storage: ' + code, options);
    this.name = 'StorageError';
    this.code = code;
  }
}
