import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { writeArtifacts } from '../src/lib/artifacts.js';

describe('writeArtifacts', () => {
  it('writes all required artifact files', async () => {
    const out = await mkdtemp(path.join(tmpdir(), 'crashiq-test-'));
    const artifacts = await writeArtifacts({
      outputDir: out,
      markdown: '# Investigation',
      diff: '--- a\n+++ b',
      meta: { ok: true },
      logs: ['{"event":"x"}']
    });

    await expect(readFile(artifacts.investigationMd, 'utf8')).resolves.toContain('# Investigation');
    await expect(readFile(artifacts.patchFile, 'utf8')).resolves.toContain('--- a');
    await expect(readFile(artifacts.metaJson, 'utf8')).resolves.toContain('"ok": true');
    await expect(readFile(artifacts.logFile, 'utf8')).resolves.toContain('"event":"x"');
  });
});
