export type Operator = { name: string; address: string; phone: string };

// 運営者の情報は公開のリポジトリに置かず、ビルドの時に環境変数から読む
const KEYS = {
  name: "GOHOUBISTAMP_OPERATOR_NAME",
  address: "GOHOUBISTAMP_OPERATOR_ADDRESS",
  phone: "GOHOUBISTAMP_OPERATOR_PHONE",
} as const;

export function readOperator(
  env: Record<string, string | undefined>,
): Operator {
  const values = {
    name: env[KEYS.name]?.trim() ?? "",
    address: env[KEYS.address]?.trim() ?? "",
    phone: env[KEYS.phone]?.trim() ?? "",
  };
  const missing = (Object.keys(KEYS) as (keyof typeof KEYS)[])
    .filter((key) => values[key] === "")
    .map((key) => KEYS[key]);
  if (missing.length > 0) {
    throw new Error(`運営者の情報がありません: ${missing.join(", ")}`);
  }
  return values;
}
