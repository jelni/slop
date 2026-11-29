export function moveIndex(index, delta, length) {
  if (length <= 0) {
    return -1;
  }
  return (((index + delta) % length) + length) % length;
}
