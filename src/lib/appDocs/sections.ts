export type SectionRead = {
  sections: string[];
  h2Count: number;
  problems: string[];
};

// 節の印は、見出し（h2）の直前に置く <span id="識別子"></span>。
// 訳した見出しから作る slug は言語ごとに変わるので、言語に依らない識別子をこの印で持つ
const MARKER = /^<span id="([a-z0-9-]+)"><\/span>$/;
const H2 = /^## \S/;

export function readSections(body: string): SectionRead {
  const lines = body.split("\n").map((line) => line.trim());
  const sections: string[] = [];
  const problems: string[] = [];
  let h2Count = 0;

  lines.forEach((line, index) => {
    if (H2.test(line)) h2Count += 1;
    const marker = MARKER.exec(line);
    if (!marker) return;
    const id = marker[1];
    sections.push(id);
    const next = lines.slice(index + 1).find((rest) => rest !== "");
    if (next === undefined || !H2.test(next)) {
      problems.push(`節の印 ${id} の次の行が見出し（h2）ではありません`);
    }
  });

  return { sections, h2Count, problems };
}
