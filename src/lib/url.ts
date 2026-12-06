export function webUrl(value: string | undefined, allowLocal = false) {
  if (!value) return undefined;
  if (allowLocal && /^\/(?![/\\])/.test(value) && !value.includes("\\")) return value;
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}
