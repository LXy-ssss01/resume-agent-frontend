import { useCallback, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Chat } from './features/chat/Chat';
import { Hero } from './features/resume/Hero';
import { Education } from './features/resume/Education';
import { ProjectsSection } from './features/resume/ProjectsSection';
import { SkillsSection } from './features/resume/SkillsSection';

export function App() {
  const [chat, setChat] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const closeChat = useCallback(() => {
    setChat(false);
    launcher.current?.focus();
  }, []);

  return <>
    <Header onOpenChat={() => setChat(true)} />
    <main id="top">
      <Hero onOpenChat={() => setChat(true)} />
      <ProjectsSection />
      <SkillsSection />
      <Education />
    </main>
    {/* <footer>刘芯妍 · 前端开发简历</footer> */}
    <Chat open={chat} close={closeChat} />
    <button ref={launcher} className="launcher glass"
      aria-label={chat ? '关闭简历助手' : '打开简历助手'}
      aria-expanded={chat} onClick={() => chat ? closeChat() : setChat(true)}>
      {chat ? '×' : '✦'}
    </button>
  </>;
}
