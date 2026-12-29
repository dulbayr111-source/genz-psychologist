export type Theory = {
  name: string;
  author: string;
  idea: string;
  full: readonly string[];
  points: readonly string[];
  example: string;
  apply: string;
  limit: string;
  source: string;
  url?: string;
};
export type TheoryGroup = { title?: string; question?: string; theories: readonly Theory[] };
export type TheorySet = { heading: string; intro: string; groups: readonly TheoryGroup[] };
