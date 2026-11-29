export const DEFAULT_FLAGS = {
  ads: true,
  confetti: true,
  arcade: true,
  theater: false,
};

export function isEnabled(flags, name) {
  const source = flags && Object.hasOwn(flags, name) ? flags : DEFAULT_FLAGS;
  return Boolean(source[name]);
}

export function toggleFlag(flags, name) {
  return { ...DEFAULT_FLAGS, ...flags, [name]: !isEnabled(flags, name) };
}
