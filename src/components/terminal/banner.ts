/**
 * Tiny 5x5 bitmap font used to draw the big block-letter banner on the
 * home screen. Add glyphs here if you change the banner text.
 */
const GLYPHS: Record<string, string[]> = {
  A: [".###.", "#...#", "#####", "#...#", "#...#"],
  C: [".####", "#....", "#....", "#....", ".####"],
  I: ["#####", "..#..", "..#..", "..#..", "#####"],
  L: ["#....", "#....", "#....", "#....", "#####"],
  M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"],
  S: [".####", "#....", ".###.", "....#", "####."],
  "0": [".###.", "#..##", "#.#.#", "##..#", ".###."],
  "1": ["..#..", ".##..", "..#..", "..#..", ".###."],
  " ": [".....", ".....", ".....", ".....", "....."],
};

export function bigText(text: string): string {
  const chars = text.toUpperCase().split("");
  return [0, 1, 2, 3, 4]
    .map((row) =>
      chars
        .map((c) => (GLYPHS[c] ?? GLYPHS[" "])[row])
        .join(" ")
        .replaceAll("#", "█")
        .replaceAll(".", " "),
    )
    .join("\n");
}
