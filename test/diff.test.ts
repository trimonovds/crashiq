import { describe, expect, it } from 'vitest';

import { extractUnifiedDiff } from '../src/lib/diff.js';

describe('extractUnifiedDiff', () => {
  it('extracts diff fenced block and rewrites markdown section', () => {
    const md = 'Hello\n```diff\n--- a/a\n+++ b/a\n@@\n-x\n+y\n```\nBye';
    const result = extractUnifiedDiff(md);

    expect(result.diff).toContain('--- a/a');
    expect(result.markdownWithoutDiff).toContain('(see patch file)');
  });

  it('returns empty diff when block is absent', () => {
    const md = 'No diff here';
    const result = extractUnifiedDiff(md);
    expect(result.diff).toBe('');
    expect(result.markdownWithoutDiff).toBe(md);
  });
});
