import { WavingPortrait } from '../resume/WavingPortrait';
import { useEffect, useRef, useState } from 'react';
import { useChat } from './useChat';
import { formatAnswer } from './formatAnswer';

const suggestions = ['Singpass 签署链路','求职意向？', '合同填写页怎么实现？','国际站灰度链路怎么实现的？'];

export function Chat({ open, close }: { open: boolean; close: () => void }) {
  const { messages, busy, ask, clear } = useChat();
  const [draft, setDraft] = useState('');
  const [contactOpen, setContactOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const feed = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const contact = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !contactOpen) return;
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !contact.current?.contains(event.target)) {
        setContactOpen(false);
      }
    }
    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [open, contactOpen]);

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { if (feed.current) feed.current.scrollTop = feed.current.scrollHeight; }, [messages]);
  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) { if (event.key === 'Escape') close(); }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [open, close]);

  function send(value: string) {
    if (!value.trim() || busy) return;
    setDraft('');
    void ask(value.trim());
  }

  if (!open) return null;
  return <div className="chat-screen" role="dialog" aria-modal="true" aria-label="简历问答助手">
    <div className="chat glass">
      <div className="chat-head"><div className="chat-title"><span className="chat-star">✧</span><div className="chat-heading-copy"><b>LXY的简历实验室🧪</b><small>点击右侧可与我取得联系 </small></div><div className="contact-wrap" ref={contact}><button className="contact-button" aria-label="取得联系" aria-expanded={contactOpen} onClick={() => setContactOpen(!contactOpen)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.8A2.8 2.8 0 0 1 6.8 3h10.4A2.8 2.8 0 0 1 20 5.8v7.4a2.8 2.8 0 0 1-2.8 2.8h-5.1L7 20v-4H6.8A2.8 2.8 0 0 1 4 13.2z" /><path d="M8 8h8M8 11.5h5" /></svg></button>{contactOpen && <div className="contact-popover"><span>微信/电话</span><div className="contact-value"><b>15774549898</b><button className="copy-contact" aria-label="复制手机号" title="复制手机号" onClick={async () => { try { await navigator.clipboard.writeText('15774549898'); setNotice('手机号已复制'); } catch { setNotice('手机号：15774549898'); } }}>⧉</button></div><span>邮箱</span><div className="contact-value"><b className="contact-email">1647442719@qq.com</b><button className="copy-contact" aria-label="复制邮箱" title="复制邮箱" onClick={async () => { try { await navigator.clipboard.writeText('1647442719@qq.com'); setNotice('邮箱已复制'); } catch { setNotice('邮箱：1647442719@qq.com'); } }}>⧉</button></div></div>}</div></div><div className="chat-head-actions"><button className="clear-history" disabled={busy || !messages.length} onClick={() => { if (clear()) { setNotice('对话记录已清空'); setContactOpen(false); } }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m3 3v7m6-7v7" /></svg><span>清空历史</span></button><button className="close" aria-label="关闭对话" onClick={close}>×</button></div></div>
      {notice && <div className="chat-notice" role="status">{notice}<button aria-label="关闭提示" onClick={() => setNotice('')}>×</button></div>}
      <div className="feed" ref={feed} role="log" aria-label="对话记录">
        {!messages.length && <><div className="chat-welcome"><WavingPortrait /><h2>Hello！欢迎来到刘芯妍的简历工作室！</h2><p>你可以问我关于她的任何问题</p></div><div className="suggestions-title">试试这样问</div><div className="suggestions">{suggestions.map(suggestion => <button key={suggestion} onClick={() => send(suggestion)}>{suggestion}<span aria-hidden="true">›</span></button>)}</div></>}
        {messages.map((message, index) => <div className={'message ' + message.role} key={index}>
          {message.mode && <small>{message.mode}</small>}
          <div>{message.text ? (message.role === 'assistant' ? formatAnswer(message.text) : message.text) : <span className="thinking"><i></i><i></i><i></i>{message.progress || '正在整理回答…'}</span>}</div>
        </div>)}
      </div>
      <form onSubmit={event => { event.preventDefault(); send(draft); }}>
        <input ref={input} aria-label="输入问题" placeholder="输入你的问题…" value={draft} onChange={event => setDraft(event.target.value)} maxLength={500} />
        <button className="primary" disabled={busy || !draft.trim()} aria-label="发送">↑</button>
      </form>
    </div>
  </div>;
}
