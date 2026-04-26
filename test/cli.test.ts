import { describe, expect, it } from 'vitest';

import { parseArgs } from '../src/cli.js';

describe('parseArgs', () => {
  it('parses required and optional arguments including prompt variables', () => {
    const options = parseArgs([
      '--issue-url',
      'https://github.com/acme/app/issues/123',
      '--repo-path',
      '/tmp/repo',
      '--output-dir',
      '/tmp/out',
      '--prompt-file',
      './prompts/custom.md',
      '--engine',
      'pi-sdk',
      '--model',
      'provider:model',
      '--thinking-level',
      'high',
      '--var.ticket',
      'MOB-1'
    ]);

    expect(options.issueUrl).toBe('https://github.com/acme/app/issues/123');
    expect(options.repoPath).toBe('/tmp/repo');
    expect(options.outputDir).toBe('/tmp/out');
    expect(options.promptFile).toBe('./prompts/custom.md');
    expect(options.engine).toBe('pi-sdk');
    expect(options.model).toBe('provider:model');
    expect(options.thinkingLevel).toBe('high');
    expect(options.promptVariables).toEqual({ ticket: 'MOB-1' });
  });
});
