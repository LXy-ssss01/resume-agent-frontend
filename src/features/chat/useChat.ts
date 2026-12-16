import { useRef, useState } from 'react';
import { streamChat } from './chatApi';

type Message = {
  role: 'user' | 'assistant';
  text: string;
  sources?: string[];
  mode?: string;
  progress?: string;
};

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);

  async function ask(question: string) {
    if (sending.current) return;
    sending.current = true;
    setBusy(true);
    setMessages(previous => [
      ...previous,
      { role: 'user', text: question },
      { role: 'assistant', text: '' },
    ]);

    function update(change: (message: Message) => Message) {
      setMessages(previous => {
        const last = previous.at(-1);
        return last ? [...previous.slice(0, -1), change(last)] : previous;
      });
    }

    try {
      await streamChat(question, async event => {
        switch (event.type) {
          case 'progress':
            update(message => ({ ...message, progress: event.data }));
            break;
          case 'delta':
            for (const character of event.data) {
              update(message => ({ ...message, progress: undefined, text: message.text + character }));
              await new Promise(resolve => setTimeout(resolve, 12));
            }
            break;
          case 'sources':
            update(message => ({ ...message, sources: event.data }));
            break;
          case 'mode':
            update(message => ({ ...message, mode: event.data }));
            break;
        }
      });
    } catch {
      update(message => ({
        ...message,
        text: [message.text, '连接中断，请重新发送。'].filter(Boolean).join('\n\n'),
      }));
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  function clear() {
    if (sending.current) return false;
    setMessages([]);
    return true;
  }

  return { messages, busy, ask, clear };
}
