import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { runEngine } from './engines/index.js';
import { writeArtifacts } from './lib/artifacts.js';
import { extractUnifiedDiff } from './lib/diff.js';
import { getGitCommit } from './lib/git.js';
import { renderTemplate } from './lib/template.js';
import type { RunOptions } from './types.js';

export async function runInvestigation(options: RunOptions) {
  const promptTemplate = await readFile(options.promptFile, 'utf8');
  const prompt = renderTemplate(promptTemplate, {
    issue_url: options.issueUrl,
    repo_path: options.repoPath,
    ...options.promptVariables
  });

  const engineResult = await runEngine(options.engine, {
    prompt,
    cwd: options.repoPath,
    model: options.model,
    thinkingLevel: options.thinkingLevel
  });

  const commit = await getGitCommit(options.repoPath);
  const extracted = extractUnifiedDiff(engineResult.finalText);

  const meta = {
    createdAt: new Date().toISOString(),
    commit,
    prompt,
    parameters: {
      issueUrl: options.issueUrl,
      repoPath: options.repoPath,
      promptFile: path.resolve(options.promptFile),
      engine: options.engine,
      model: options.model ?? null,
      thinkingLevel: options.thinkingLevel ?? null,
      promptVariables: options.promptVariables
    },
    engine: {
      rawEventsCount: engineResult.rawEventsCount
    }
  };

  const artifacts = await writeArtifacts({
    outputDir: options.outputDir,
    markdown: extracted.markdownWithoutDiff,
    diff: extracted.diff,
    meta,
    logs: engineResult.logs
  });

  return { artifacts, meta };
}
