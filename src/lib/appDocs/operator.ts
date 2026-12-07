export type Operator = { name: string; address: string; phone: string };

export function readOperator(
  _env: Record<string, string | undefined>,
): Operator {
  throw new Error("未実装");
}
