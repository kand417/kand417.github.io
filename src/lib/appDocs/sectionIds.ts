type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

export function assignSectionIds(_tree: HastNode, _sections: string[]): void {
  throw new Error("未実装");
}
