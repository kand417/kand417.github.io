import type { AppDocLang } from "./check.ts";

type UiText = {
  // <html lang> に入れる BCP 47 の言語タグ
  htmlLang: string;
  // 言語の切り替えに出す、その言語での言語名
  languageName: string;
  updated: string;
  languages: string;
  // 日本語以外の版の冒頭に出す、正本についての注記
  translationNote: string;
  japaneseVersion: string;
  operatorHeading: string;
  operatorName: string;
  operatorAddress: string;
  operatorPhone: string;
  operatorEmail: string;
  sendEmail: string;
  // スクリプトが動かない環境で、全角の「＠」を半角に直してもらうための案内
  emailNoscript: string;
};

export const UI: Record<AppDocLang, UiText> = {
  ja: {
    htmlLang: "ja",
    languageName: "日本語",
    updated: "最終更新日",
    languages: "言語",
    translationNote: "",
    japaneseVersion: "日本語の版",
    operatorHeading: "運営者",
    operatorName: "名前",
    operatorAddress: "住所",
    operatorPhone: "電話番号",
    operatorEmail: "メールアドレス",
    sendEmail: "メールを送る",
    emailNoscript:
      "迷惑メール対策のため「＠」を全角にしています。半角の「@」に直してお送りください。",
  },
  en: {
    htmlLang: "en",
    languageName: "English",
    updated: "Last updated",
    languages: "Languages",
    translationNote:
      "This page is a translation. If it differs from the Japanese version, the Japanese version prevails.",
    japaneseVersion: "Japanese version",
    operatorHeading: "Operator",
    operatorName: "Name",
    operatorAddress: "Address",
    operatorPhone: "Phone",
    operatorEmail: "Email",
    sendEmail: "Send an email",
    emailNoscript:
      "To prevent spam, the address uses a full-width “＠”. Please replace it with a regular “@”.",
  },
  es: {
    htmlLang: "es",
    languageName: "Español",
    updated: "Última actualización",
    languages: "Idiomas",
    translationNote:
      "Esta página es una traducción. Si difiere de la versión en japonés, prevalece la versión en japonés.",
    japaneseVersion: "Versión en japonés",
    operatorHeading: "Responsable",
    operatorName: "Nombre",
    operatorAddress: "Dirección",
    operatorPhone: "Teléfono",
    operatorEmail: "Correo electrónico",
    sendEmail: "Enviar un correo",
    emailNoscript:
      "Para evitar el spam, la dirección usa una «＠» de ancho completo. Sustitúyala por una «@» normal.",
  },
  "pt-br": {
    htmlLang: "pt-BR",
    languageName: "Português (Brasil)",
    updated: "Última atualização",
    languages: "Idiomas",
    translationNote:
      "Esta página é uma tradução. Se houver diferença em relação à versão em japonês, prevalece a versão em japonês.",
    japaneseVersion: "Versão em japonês",
    operatorHeading: "Controlador",
    operatorName: "Nome",
    operatorAddress: "Endereço",
    operatorPhone: "Telefone",
    operatorEmail: "E-mail",
    sendEmail: "Enviar um e-mail",
    emailNoscript:
      "Para evitar spam, o endereço usa um “＠” de largura total. Substitua-o por um “@” comum.",
  },
  fr: {
    htmlLang: "fr",
    languageName: "Français",
    updated: "Dernière mise à jour",
    languages: "Langues",
    translationNote:
      "Cette page est une traduction. En cas de divergence avec la version japonaise, la version japonaise prévaut.",
    japaneseVersion: "Version japonaise",
    operatorHeading: "Responsable du traitement",
    operatorName: "Nom",
    operatorAddress: "Adresse",
    operatorPhone: "Téléphone",
    operatorEmail: "E-mail",
    sendEmail: "Envoyer un e-mail",
    emailNoscript:
      "Pour éviter le spam, l’adresse utilise un « ＠ » pleine chasse. Remplacez-le par un « @ » normal.",
  },
  de: {
    htmlLang: "de",
    languageName: "Deutsch",
    updated: "Zuletzt aktualisiert",
    languages: "Sprachen",
    translationNote:
      "Diese Seite ist eine Übersetzung. Bei Abweichungen von der japanischen Fassung gilt die japanische Fassung.",
    japaneseVersion: "Japanische Fassung",
    operatorHeading: "Verantwortlicher",
    operatorName: "Name",
    operatorAddress: "Anschrift",
    operatorPhone: "Telefon",
    operatorEmail: "E-Mail",
    sendEmail: "E-Mail senden",
    emailNoscript:
      "Zum Schutz vor Spam enthält die Adresse ein „＠“ in voller Breite. Bitte ersetzen Sie es durch ein normales „@“.",
  },
  it: {
    htmlLang: "it",
    languageName: "Italiano",
    updated: "Ultimo aggiornamento",
    languages: "Lingue",
    translationNote:
      "Questa pagina è una traduzione. In caso di differenze rispetto alla versione giapponese, prevale la versione giapponese.",
    japaneseVersion: "Versione giapponese",
    operatorHeading: "Titolare del trattamento",
    operatorName: "Nome",
    operatorAddress: "Indirizzo",
    operatorPhone: "Telefono",
    operatorEmail: "E-mail",
    sendEmail: "Invia un’e-mail",
    emailNoscript:
      "Per evitare lo spam, l’indirizzo usa una «＠» a larghezza piena. La sostituisca con una «@» normale.",
  },
  ko: {
    htmlLang: "ko",
    languageName: "한국어",
    updated: "최종 업데이트",
    languages: "언어",
    translationNote:
      "이 페이지는 번역본입니다. 일본어판과 내용이 다를 경우 일본어판이 우선합니다.",
    japaneseVersion: "일본어판",
    operatorHeading: "운영자",
    operatorName: "이름",
    operatorAddress: "주소",
    operatorPhone: "전화번호",
    operatorEmail: "이메일",
    sendEmail: "이메일 보내기",
    emailNoscript:
      "스팸 방지를 위해 주소에 전각 ‘＠’를 사용했습니다. 반각 ‘@’로 바꿔서 보내 주십시오.",
  },
  "zh-hans": {
    htmlLang: "zh-Hans",
    languageName: "简体中文",
    updated: "最后更新",
    languages: "语言",
    translationNote: "本页面为译文。如与日文版有出入，以日文版为准。",
    japaneseVersion: "日文版",
    operatorHeading: "运营者",
    operatorName: "姓名",
    operatorAddress: "地址",
    operatorPhone: "电话",
    operatorEmail: "电子邮件",
    sendEmail: "发送邮件",
    emailNoscript:
      "为防止垃圾邮件，地址中使用了全角“＠”。请改为半角“@”后发送。",
  },
  "zh-hant": {
    htmlLang: "zh-Hant",
    languageName: "繁體中文",
    updated: "最後更新",
    languages: "語言",
    translationNote: "本頁面為譯文。如與日文版有出入，以日文版為準。",
    japaneseVersion: "日文版",
    operatorHeading: "營運者",
    operatorName: "姓名",
    operatorAddress: "地址",
    operatorPhone: "電話",
    operatorEmail: "電子郵件",
    sendEmail: "傳送郵件",
    emailNoscript:
      "為防止垃圾郵件，地址中使用了全形「＠」。請改為半形「@」後傳送。",
  },
};
