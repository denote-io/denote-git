/** Longest host hint shown; the host's hints fit well within it. */
const MAX_HOST_HINT_LENGTH = 500;

const HOST_HINT = /^(?:Fix: |Signing failed\.)/;

/**
 * Describes a failed Git command and appends the actionable hint the host adds
 * as the last such line of stderr. The hint is removed before `detailOf` reads
 * stderr, so it is shown once and never cut by the per-line limit.
 */
export function withHostHint(stderr: string, detailOf: (stderr: string) => string): string {
  const lines = stderr.split("\n");
  let index = lines.length - 1;
  while (index >= 0 && !HOST_HINT.test(lines[index].trim())) index -= 1;
  if (index < 0) return detailOf(stderr);
  const hint = truncate(lines[index].trim(), MAX_HOST_HINT_LENGTH);
  const detail = detailOf(lines.filter((_, line) => line !== index).join("\n"));
  return detail ? `${detail} ${hint}` : hint;
}

/** Cuts whole characters, so a translated message is never split through one. */
export function truncate(value: string, limit: number): string {
  const characters = Array.from(value);
  return characters.length > limit ? `${characters.slice(0, limit).join("")}…` : value;
}
