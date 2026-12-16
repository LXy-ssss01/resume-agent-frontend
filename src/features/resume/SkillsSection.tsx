import { skillGroups } from './data';
import { education } from './data';

export function SkillsSection() {
  return (
    <section id="skills" className="resume-section">
      <div className="section-heading">
        <div><span className="eyebrow">CAPABILITIES</span><h2>技术能力</h2></div>
        <p>围绕业务交付组织的技能与实践</p>
      </div>
      <div className="skills-grid">
        {skillGroups.map(group => (
          <article className="skill-item" key={group.title}>
            <div><h3>{group.title}</h3><p>{group.description}</p>
              <div className="tags">{group.stack.map(item => <span key={item}>{item}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
      <div className="course-card"><span className="course-icon">▤</span><div><span className="eyebrow">WHAT I LEARNED</span><h3>计算机科学与技术</h3><p>{education.school} · 本科</p><div className="tags">{['数据结构','Web前端开发','计算机网络','操作系统','计算机组成原理','MySQL数据库'].map(x => <span key={x}>{x}</span>)}</div></div></div>
      <div className="personality-row"><article><span className="trait-icon zodiac">♉</span><div><small>星座</small><b>金牛座</b></div></article><article><span className="trait-icon mbti-icon">ISFP</span><div><small>MBTI</small><b>探险家型 · ISFP</b></div></article></div>
    </section>
  );
}
