export function hashPin(pin) {
  let hash = 5381;
  const text = "tasknebula:" + pin;
  for (let i = 0; i < text.length; i++) {
    hash = ((hash << 5) + hash + text.charCodeAt(i)) >>> 0;
  }
  return hash.toString(16);
}

export function pinMatches(pin, storedHash) {
  return Boolean(storedHash) && hashPin(pin) === storedHash;
}

export function validPin(pin) {
  return /^\d{4,8}$/.test(pin);
}
