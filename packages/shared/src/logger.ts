export const log = {
  info: (...args: unknown[]) => console.info("[ACME]", ...args),
  warn: (...args: unknown[]) => console.warn("[ACME]", ...args),
  error: (...args: unknown[]) => console.error("[ACME]", ...args)
};
