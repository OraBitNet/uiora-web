import { kindCounts } from "./generated/registry.ts";

function quantity(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}

export const libraryKindItems = [
  quantity(kindCounts.component, "component"),
  quantity(kindCounts.block, "block"),
  quantity(kindCounts.screen, "screen"),
  quantity(kindCounts.ai, "AI item", "AI items"),
];

export const libraryKindSummary = libraryKindItems.join(", ");

export const libraryKindSentence = `${libraryKindItems.slice(0, -1).join(", ")}, and ${libraryKindItems.at(-1)}`; 
