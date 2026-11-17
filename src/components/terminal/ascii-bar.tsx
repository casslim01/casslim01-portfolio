/** A text progress bar such as `[########------] 60%`. */
export function AsciiBar({ value, width = 20 }: { value: number; width?: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  const filled = Math.round((clamped / 100) * width);
  return (
    <span
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      className="whitespace-pre"
    >
      [<span>{"#".repeat(filled)}</span>
      <span className="text-phosphor-faint">{"-".repeat(width - filled)}</span>]{" "}
      {String(clamped).padStart(3, " ")}%
    </span>
  );
}
