#!/usr/bin/env node

import path from 'node:path';
import { pathToFileURL } from 'node:url';

import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

import { runInvestigation } from './runInvestigation.js';
import type { RunOptions } from './types.js';

function collectPromptVariables(argv: Record<string, unknown>): Record<string, string> {
  return Object.entries(argv).reduce<Record<string, string>>((acc, [key, value]) => {
    if (key.startsWith('var.') && typeof value === 'string') {
      acc[key.slice(4)] = value;
    }
    return acc;
  }, {});
}

export function parseArgs(argv: string[]): RunOptions {
  const parsed = yargs(argv)
    .scriptName('crashiq-agent')
    .option('issue-url', {
      type: 'string',
      describe: 'GitHub issue URL with the crash report',
      demandOption: true
    })
    .option('repo-path', {
      type: 'string',
      describe: 'Path to local repository under investigation',
      default: process.cwd()
    })
    .option('output-dir', {
      type: 'string',
      describe: 'Directory where investigation artifacts will be written'
    })
    .option('prompt-file', {
      type: 'string',
      describe: 'Path to prompt template file',
      default: path.join(process.cwd(), 'prompts', 'default-investigation.md')
    })
    .option('engine', {
      type: 'string',
      describe: 'Engine adapter name',
      default: 'pi-sdk'
    })
    .option('model', {
      type: 'string',
      describe: 'Model identifier override (engine dependent)'
    })
    .option('thinking-level', {
      type: 'string',
      describe: 'Thinking level override (engine dependent)'
    })
    .parserConfiguration({
      'dot-notation': false,
      'unknown-options-as-args': false
    })
    .help(false)
    .version(false)
    .strict(false)
    .parseSync();

  const repoPath = parsed['repo-path'];
  const outputDir = parsed['output-dir'] ?? path.join(repoPath, '.crashiq', Date.now().toString());

  return {
    issueUrl: parsed['issue-url'],
    repoPath,
    outputDir,
    promptFile: parsed['prompt-file'],
    promptVariables: collectPromptVariables(parsed as Record<string, unknown>),
    engine: parsed.engine,
    model: parsed.model,
    thinkingLevel: parsed['thinking-level']
  };
}

export async function main(argv = hideBin(process.argv)) {
  const options = parseArgs(argv);
  const result = await runInvestigation(options);

  console.log('Investigation completed.');
  console.log(`- investigation.md: ${result.artifacts.investigationMd}`);
  console.log(`- fix.patch: ${result.artifacts.patchFile}`);
  console.log(`- meta.json: ${result.artifacts.metaJson}`);
  console.log(`- agent.log.jsonl: ${result.artifacts.logFile}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
}
