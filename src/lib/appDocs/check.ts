export const APP_DOC_LANGS = [
  "ja",
  "en",
  "es",
  "pt-br",
  "fr",
  "de",
  "it",
  "ko",
  "zh-hans",
  "zh-hant",
] as const;

export type AppDocLang = (typeof APP_DOC_LANGS)[number];

// 文書を日本語だけで出すアプリ。ここに無いアプリは、10言語が揃うことを確かめる
const JAPANESE_ONLY = new Set(["janryokugym"]);

// 文書の名前（「アプリ/文書」）から、そのアプリの文書が揃えるべき言語を返す
export function docLangs(doc: string): readonly AppDocLang[] {
  return JAPANESE_ONLY.has(doc.split("/")[0]) ? ["ja"] : APP_DOC_LANGS;
}

export type AppDocMeta = {
  lang: string;
  updated: string;
  sourceUpdated?: string;
  sections: string[];
  h2Count: number;
};

// どの言語の版も、日本語の正本と同じ節を、同じ順に持つことを確かめる
export function checkAppDocSet(doc: string, docs: AppDocMeta[]): string[] {
  const problems: string[] = [];
  const langs = docLangs(doc);
  const known = new Set<string>(langs);
  const counts = new Map<string, number>();
  for (const meta of docs) {
    counts.set(meta.lang, (counts.get(meta.lang) ?? 0) + 1);
  }

  for (const lang of langs) {
    const count = counts.get(lang) ?? 0;
    if (count === 0) problems.push(`${doc}: ${lang} の版がありません`);
    if (count > 1) problems.push(`${doc}: ${lang} の版が${count}つあります`);
  }
  for (const lang of counts.keys()) {
    if (!known.has(lang))
      problems.push(`${doc}: ${lang} は対象の言語ではありません`);
  }

  const source = docs.find((meta) => meta.lang === "ja");
  for (const meta of docs) {
    if (!known.has(meta.lang)) continue;
    if (meta.h2Count !== meta.sections.length) {
      problems.push(
        `${doc}: ${meta.lang} の見出し（h2）が${meta.h2Count}つで、節（sections）の${meta.sections.length}つと合いません`,
      );
    }
    if (!source || meta.lang === "ja") continue;
    if (meta.sourceUpdated === undefined) {
      problems.push(
        `${doc}: ${meta.lang} に訳の元の日付（sourceUpdated）がありません`,
      );
    } else if (meta.sourceUpdated !== source.updated) {
      problems.push(
        `${doc}: ${meta.lang} の訳の元（${meta.sourceUpdated}）が、日本語の最終更新日（${source.updated}）と違います`,
      );
    }
    if (meta.sections.join(",") !== source.sections.join(",")) {
      problems.push(
        `${doc}: ${meta.lang} の節の並び（${meta.sections.join(", ")}）が、日本語（${source.sections.join(", ")}）と違います`,
      );
    }
  }
  return problems;
}
