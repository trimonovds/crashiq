import { createAgentSession } from '@mariozechner/pi-coding-agent';

import type { EngineRunInput, EngineRunResult } from '../types.js';

export async function runWithPiSdk(input: EngineRunInput): Promise<EngineRunResult> {
  const logs: string[] = [];
  let rendered = '';

  const { session } = await createAgentSession({
    cwd: input.cwd
  });

  session.subscribe((event) => {
    logs.push(JSON.stringify(event));
    if (event.type === 'message_update' && event.assistantMessageEvent.type === 'text_delta') {
      rendered += event.assistantMessageEvent.delta;
    }
  });

  await session.prompt(input.prompt);

  if (!rendered.trim()) {
    const assistantMessages = session.state.messages.filter((m) => m.role === 'assistant');
    const last = assistantMessages.at(-1);
    if (last) {
      rendered = JSON.stringify(last);
    }
  }

  if (input.model) {
    logs.push(JSON.stringify({ level: 'warn', message: 'Model override is not wired yet', model: input.model }));
  }
  if (input.thinkingLevel) {
    logs.push(
      JSON.stringify({ level: 'warn', message: 'Thinking level override is not wired yet', thinkingLevel: input.thinkingLevel })
    );
  }

  return {
    finalText: rendered,
    logs,
    rawEventsCount: logs.length
  };
}
