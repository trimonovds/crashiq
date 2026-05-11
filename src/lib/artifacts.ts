import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

export interface ArtifactPaths {
  investigationMd: string;
  patchFile: string;
  metaJson: string;
  logFile: string;
}

export async function writeArtifacts(args: {
  outputDir: string;
  markdown: string;
  diff: string;
  meta: unknown;
  logs: string[];
}): Promise<ArtifactPaths> {
  await mkdir(args.outputDir, { recursive: true });

  const investigationMd = path.join(args.outputDir, 'investigation.md');
  const patchFile = path.join(args.outputDir, 'fix.patch');
  const metaJson = path.join(args.outputDir, 'meta.json');
  const logFile = path.join(args.outputDir, 'agent.log.jsonl');

  await writeFile(investigationMd, args.markdown, 'utf8');
  await writeFile(patchFile, args.diff, 'utf8');
  await writeFile(metaJson, JSON.stringify(args.meta, null, 2), 'utf8');
  await writeFile(logFile, `${args.logs.join('\n')}\n`, 'utf8');

  return { investigationMd, patchFile, metaJson, logFile };
}
