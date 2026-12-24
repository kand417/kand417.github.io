import { test } from "node:test";
import assert from "node:assert/strict";

import {
  APP_DOC_LANGS,
  checkAppDocSet,
  docLangs,
  type AppDocMeta,
} from "../src/lib/appDocs/check.ts";
import { readOperator } from "../src/lib/appDocs/operator.ts";
import { readSections } from "../src/lib/appDocs/sections.ts";

const SECTIONS = ["on-device", "purchases", "contact"];

function fullSet(): AppDocMeta[] {
  return APP_DOC_LANGS.map((lang) => ({
    lang,
    updated: "2026-12-07",
    sourceUpdated: lang === "ja" ? undefined : "2026-12-07",
    sections: [...SECTIONS],
    h2Count: SECTIONS.length,
  }));
}

test("10言語が揃い、日付と節が日本語と合えば問題は無い", () => {
  assert.deepEqual(checkAppDocSet("privacy", fullSet()), []);
});

test("日本語だけのアプリは、日本語の版だけで揃う", () => {
  const ja = fullSet().filter((doc) => doc.lang === "ja");
  assert.deepEqual(checkAppDocSet("janryokugym/privacy", ja), []);
  assert.deepEqual(checkAppDocSet("janryokugym/privacy", []), [
    "janryokugym/privacy: ja の版がありません",
  ]);
  assert.deepEqual(docLangs("gohoubistamp/privacy"), APP_DOC_LANGS);
});

test("言語が1つ欠けると、欠けた言語を示す", () => {
  const docs = fullSet().filter((doc) => doc.lang !== "ko");
  assert.deepEqual(checkAppDocSet("privacy", docs), [
    "privacy: ko の版がありません",
  ]);
});

test("訳の元の日付が日本語の最終更新日と違うと、その言語を示す", () => {
  const docs = fullSet().map((doc) =>
    doc.lang === "fr" ? { ...doc, sourceUpdated: "2026-12-01" } : doc,
  );
  assert.deepEqual(checkAppDocSet("privacy", docs), [
    "privacy: fr の訳の元（2026-12-01）が、日本語の最終更新日（2026-12-07）と違います",
  ]);
});

test("日本語以外で訳の元の日付が無いと、その言語を示す", () => {
  const docs = fullSet().map((doc) =>
    doc.lang === "de" ? { ...doc, sourceUpdated: undefined } : doc,
  );
  assert.deepEqual(checkAppDocSet("privacy", docs), [
    "privacy: de に訳の元の日付（sourceUpdated）がありません",
  ]);
});

test("節の並びが日本語と違うと、その言語を示す", () => {
  const docs = fullSet().map((doc) =>
    doc.lang === "it"
      ? { ...doc, sections: ["purchases", "on-device", "contact"] }
      : doc,
  );
  assert.deepEqual(checkAppDocSet("privacy", docs), [
    "privacy: it の節の並び（purchases, on-device, contact）が、日本語（on-device, purchases, contact）と違います",
  ]);
});

test("見出しの数が節の数と違うと、その言語を示す", () => {
  const docs = fullSet().map((doc) =>
    doc.lang === "ja" ? { ...doc, h2Count: 2 } : doc,
  );
  assert.deepEqual(checkAppDocSet("privacy", docs), [
    "privacy: ja の見出し（h2）が2つで、節（sections）の3つと合いません",
  ]);
});

test("対象外の言語や、同じ言語の重複を示す", () => {
  const docs = [
    ...fullSet(),
    { ...fullSet()[1] },
    { ...fullSet()[1], lang: "ru" },
  ];
  assert.deepEqual(checkAppDocSet("privacy", docs), [
    "privacy: en の版が2つあります",
    "privacy: ru は対象の言語ではありません",
  ]);
});

test("運営者の情報が揃っていれば、前後の空白を除いて返す", () => {
  assert.deepEqual(
    readOperator({
      GOHOUBISTAMP_OPERATOR_NAME: " Example Operator ",
      GOHOUBISTAMP_OPERATOR_ADDRESS: "0-0-0 Example, Invalid City",
      GOHOUBISTAMP_OPERATOR_PHONE: "+00-0000-0000",
    }),
    {
      name: "Example Operator",
      address: "0-0-0 Example, Invalid City",
      phone: "+00-0000-0000",
    },
  );
});

test("運営者の情報が欠けるか空なら、欠けた名前を示して失敗する", () => {
  assert.throws(
    () =>
      readOperator({
        GOHOUBISTAMP_OPERATOR_NAME: "Example Operator",
        GOHOUBISTAMP_OPERATOR_PHONE: "  ",
      }),
    {
      message:
        "運営者の情報がありません: GOHOUBISTAMP_OPERATOR_ADDRESS, GOHOUBISTAMP_OPERATOR_PHONE",
    },
  );
});

test("節の印から、節の識別子と見出しの数を読む", () => {
  const body = [
    "前書き",
    "",
    '<span id="restore"></span>',
    "",
    "## 購入を復元するには",
    "",
    "本文 ## は行の途中なので見出しではない",
    "",
    "### 小見出し",
    "",
    '<span id="contact"></span>',
    "## お問い合わせ",
  ].join("\n");
  assert.deepEqual(readSections(body), {
    sections: ["restore", "contact"],
    h2Count: 2,
    problems: [],
  });
});

test("節の印の次が見出し（h2）でなければ示す", () => {
  const body = ['<span id="restore"></span>', "", "本文", "## 見出し"].join(
    "\n",
  );
  assert.deepEqual(readSections(body).problems, [
    "節の印 restore の次の行が見出し（h2）ではありません",
  ]);
});

test("印の無い見出しも数えるので、節の数と合わなくなる", () => {
  const body = ['<span id="restore"></span>', "## 一つ目", "## 二つ目"].join(
    "\n",
  );
  assert.deepEqual(readSections(body), {
    sections: ["restore"],
    h2Count: 2,
    problems: [],
  });
});
