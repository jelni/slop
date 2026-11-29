export function storageReport(storage, prefix = "tasknebula.") {
  const rows = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (key && key.startsWith(prefix)) {
      const value = storage.getItem(key) || "";
      rows.push({
        key,
        bytes: value.length,
        preview: value.slice(0, 80),
      });
    }
  }
  return rows.sort((a, b) => a.key.localeCompare(b.key));
}

export function totalBytes(rows) {
  return rows.reduce((sum, row) => sum + row.bytes, 0);
}
