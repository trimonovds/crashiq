#!/usr/bin/env node

import path from 'node:path';

import { runInvestigation } from './runInvestigation.js';
import type { RunOptions } from './types.js';

function parseArgs(argv: string[]): RunOptions {
  const map = new Map<string, string>();
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) {
      continue;
    }
    const key = token.slice(2);
    const value = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : 'true';
    map.set(key, value);
    if (value !== 'true') {
      i += 1;
    }
  }

  const issueUrl = map.get('issue-url');
  if (!issueUrl) {
    throw new Error('Missing required --issue-url');
  }

  const repoPath = map.get('repo-path') ?? process.cwd();
  const outputDir = map.get('output-dir') ?? path.join(repoPath, '.crashiq', Date.now().toString());
  const promptFile = map.get('prompt-file') ?? path.join(process.cwd(), 'prompts', 'default-investigation.md');
  const engine = map.get('engine') ?? 'pi-sdk';

  const promptVariables: Record<string, string> = {};
  for (const [key, value] of map.entries()) {
    if (key.startsWith('var.')) {
      promptVariables[key.slice(4)] = value;
    }
  }

  return {
    issueUrl,
    repoPath,
    outputDir,
    promptFile,
    promptVariables,
    engine,
    model: map.get('model'),
    thinkingLevel: map.get('thinking-level')
  };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const result = await runInvestigation(options);

  console.log('Investigation completed.');
  console.log(`- investigation.md: ${result.artifacts.investigationMd}`);
  console.log(`- fix.patch: ${result.artifacts.patchFile}`);
  console.log(`- meta.json: ${result.artifacts.metaJson}`);
  console.log(`- agent.log.jsonl: ${result.artifacts.logFile}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
