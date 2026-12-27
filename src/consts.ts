import type { Metadata, Site, Socials } from "@types";

export const SITE: Site = {
  TITLE: "あんでぃ",
  DESCRIPTION: "個人開発アプリを紹介するポートフォリオサイトです。",
  // スパム対策として、完成したアドレスは HTML に書かず、ブラウザで組み立てて表示する
  EMAIL: { USER: "contact", DOMAIN: "kand417.com" },
  NUM_POSTS_ON_HOMEPAGE: 5,
  NUM_PROJECTS_ON_HOMEPAGE: 10,
};

export const HOME: Metadata = {
  TITLE: "Portfolio",
  DESCRIPTION:
    "あんでぃが開発したアプリケーションを紹介するポートフォリオです。",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "アプリ開発や個人開発の記録をまとめています。",
};

export const ABOUT: Metadata = {
  TITLE: "About",
  DESCRIPTION: "アプリを開発している、あんでぃの自己紹介です。",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "あんでぃが開発したアプリケーションの紹介です。",
};

export const SOCIALS: Socials = [
  // {
  //   NAME: "X (formerly Twitter)",
  //   HREF: "https://twitter.com/boogerbuttcheek",
  // },
  // {
  //   NAME: "GitHub",
  //   HREF: "https://github.com/kand417",
  // },
];
