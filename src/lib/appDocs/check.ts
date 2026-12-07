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

export type AppDocMeta = {
  lang: string;
  updated: string;
  sourceUpdated?: string;
  sections: string[];
  h2Count: number;
};

export function checkAppDocSet(_doc: string, _docs: AppDocMeta[]): string[] {
  throw new Error("未実装");
}
