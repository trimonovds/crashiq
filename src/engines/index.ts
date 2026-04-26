import type { EngineRunInput, EngineRunResult } from '../types.js';
import { runWithPiSdk } from './piSdkEngine.js';

export async function runEngine(engine: string, input: EngineRunInput): Promise<EngineRunResult> {
  if (engine === 'pi-sdk') {
    return runWithPiSdk(input);
  }

  throw new Error(`Unsupported engine: ${engine}`);
}
