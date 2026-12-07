export type SectionRead = {
  sections: string[];
  h2Count: number;
  problems: string[];
};

export function readSections(_body: string): SectionRead {
  throw new Error("未実装");
}
