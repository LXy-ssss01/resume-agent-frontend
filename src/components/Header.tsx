import { useState } from 'react';
import { education, profile } from '../features/resume/data';

export function Header({ onOpenChat }: { onOpenChat: () => void }) {
  const [open, setOpen] = useState(false);
  return <header className="nav glass">
    <div className="profile-menu">
      <button className="profile-trigger" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}>
        <span className="avatar" aria-hidden="true">刘</span><span>Hello, <b>{profile.name}</b></span><span className={'chevron' + (open ? ' is-open' : '')} aria-hidden="true" />
      </button>
      {open && <div className="profile-popover"><b>{profile.role}</b><span>{education.school} · {education.degree}</span><span>{education.period}</span></div>}
    </div>
    <nav><a href="#skills">课程与技能</a><a href="#projects">项目</a><a href="#education">教育</a></nav>
    <button className="star-action" aria-label="和简历助手对话" onClick={onOpenChat}>✧</button>
  </header>;
}
