import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { APP_DOC_LANGS } from "./lib/appDocs/check.ts";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      draft: z.boolean().optional(),
      image: image().optional(),
      icon: image().optional(),
      platform: z.string().optional(),
      role: z.string().optional(),
      status: z.string().optional(),
      stack: z.array(z.string()).optional(),
      highlights: z.array(z.string()).optional(),
      demoURL: z.string().optional(),
      demoLabel: z.string().optional(),
      repoURL: z.string().optional(),
    }),
});

// App Store とアプリから開く、アプリごとの文書（プライバシーポリシーとサポート）。
// id は「アプリ/文書/言語」（例: gohoubistamp/privacy/ja）。
// 各節の見出しの前に、言語に依らない節の印 <span id="識別子"></span> を置く
const appDocs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/apps" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(APP_DOC_LANGS),
    updated: z.coerce.date(),
    // 訳した元の日本語の版の最終更新日。日本語の版には書かない
    sourceUpdated: z.coerce.date().optional(),
  }),
});

export const collections = { blog, projects, appDocs };
