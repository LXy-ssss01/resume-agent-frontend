export type ChatEvent =
  | { type: 'delta' | 'mode' | 'progress'; data: string }
  | { type: 'sources'; data: string[] };

export async function streamChat(question: string, onEvent: (event: ChatEvent) => void | Promise<void>) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  });
  if (!response.ok || !response.body) throw new Error('连接失败');

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) throw new Error('连接中断');

      buffer += value;
      const frames = buffer.split(/\r?\n\r?\n/);
      buffer = frames.pop() ?? '';
      for (const frame of frames) {
        const [event, payload] = frame.split(/\r?\n/);
        if (!payload?.startsWith('data: ')) continue;
        if (event === 'event: done') return;

        const data: unknown = JSON.parse(payload.slice(6));
        if (event === 'event: sources' && Array.isArray(data) &&
            data.every((source): source is string => typeof source === 'string')) {
          await onEvent({ type: 'sources', data });
        } else if (typeof data === 'string') {
          if (event === 'event: delta') await onEvent({ type: 'delta', data });
          if (event === 'event: progress') await onEvent({ type: 'progress', data });
          if (event === 'event: mode') await onEvent({ type: 'mode', data });
        }
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
