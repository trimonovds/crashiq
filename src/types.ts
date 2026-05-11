export type EngineName = 'pi-sdk' | string;

export interface RunOptions {
  issueUrl: string;
  repoPath: string;
  outputDir: string;
  promptFile: string;
  promptVariables: Record<string, string>;
  engine: EngineName;
  model?: string;
  thinkingLevel?: string;
}

export interface EngineRunInput {
  prompt: string;
  cwd: string;
  model?: string;
  thinkingLevel?: string;
}

export interface EngineRunResult {
  finalText: string;
  logs: string[];
  rawEventsCount: number;
}
