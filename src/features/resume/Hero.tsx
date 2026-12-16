import { WavingPortrait } from './WavingPortrait';
import { profile } from './data';
import { useEffect, useState } from 'react';

export function Hero({ onOpenChat }: { onOpenChat: () => void }) {
  const [showWorkStyle, setShowWorkStyle] = useState(false);

  useEffect(() => {
    if (!showWorkStyle) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowWorkStyle(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showWorkStyle]);

  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">FRONTEND ENGINEER · E-SIGNATURE</span>
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="intro">{profile.summary}</p>
        <div className="actions">
          <a className="primary" href="#projects">查看项目经历 <span aria-hidden="true">↓</span></a>
          <button className="secondary" onClick={onOpenChat}>简历问答 <span aria-hidden="true">↗</span></button>
        </div>
        <nav className="quick-actions" aria-label="快捷浏览"><a href="#projects">↗ 项目</a><a href="#skills">◇ 技能</a><a href="#education">◎ 教育</a></nav>
      </div>
      <aside className="hero-aside">
        <WavingPortrait />
        <span className="aside-kicker">MBTI</span>
        <strong className="mbti">ISFP</strong>
        <button className="work-style-trigger" onClick={() => setShowWorkStyle(true)}>
          <span aria-hidden="true">✦</span> 我的工作方式 <span className="work-style-arrow" aria-hidden="true">↗</span>
        </button>
      </aside>
      {showWorkStyle && (
        <div className="modal-backdrop" role="presentation" onClick={() => setShowWorkStyle(false)}>
          <article className="project-modal work-style-modal" role="dialog" aria-modal="true" aria-labelledby="work-style-title" onClick={event => event.stopPropagation()}>
            <button className="modal-close" aria-label="关闭" onClick={() => setShowWorkStyle(false)}>×</button>
            <span className="project-group">HOW I WORK</span>
            <h2 id="work-style-title">我的工作方式</h2>
            <p>我习惯用清晰的沟通、稳定的节奏和持续的协作，把复杂任务一步步推进落地。</p>
            <ul className="work-style-list">{profile.strengths.map(strength => <li key={strength}><span aria-hidden="true">✓</span>{strength}</li>)}</ul>
          </article>
        </div>
      )}
    </section>
  );
}
