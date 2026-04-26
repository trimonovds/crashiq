export interface ExtractedDiff {
  markdownWithoutDiff: string;
  diff: string;
}

export function extractUnifiedDiff(markdown: string): ExtractedDiff {
  const regex = /```(?:diff|patch)\n([\s\S]*?)```/m;
  const match = markdown.match(regex);
  if (!match) {
    return { markdownWithoutDiff: markdown, diff: '' };
  }

  const diff = match[1].trim();
  const markdownWithoutDiff = markdown.replace(match[0], '```diff\n(see patch file)\n```');
  return { markdownWithoutDiff, diff };
}
