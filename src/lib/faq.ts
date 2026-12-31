import type { Copy } from "@/lib/copy";

// Order of the visible FAQ. The structured data uses the same list.
export const FAQ_KEYS = [
  ["qWhat", "aWhat"],
  ["q1", "a1"],
  ["qBuy", "aBuy"],
  ["q2", "a2"],
  ["qVeg", "aVeg"],
  ["q3", "a3"],
  ["q4", "a4"],
  ["q5", "a5"],
  ["q6", "a6"],
  ["q7", "a7"],
  ["q8", "a8"],
] as const satisfies readonly (readonly [keyof Copy, keyof Copy])[];

// Questions kept out of FAQ structured data and llms.txt.
// q5 names GLP-1 medicines and is waiting for legal review.
export const FAQ_SCHEMA_SKIP: readonly (keyof Copy)[] = ["q5"];
