import { education, honors } from './data';

export function Education() {
  return (
    <section id="education" className="resume-section">
      <div className="section-heading">
        <div><span className="eyebrow">BACKGROUND</span><h2>教育与荣誉</h2></div>
      </div>
      <article className="education-row">
        <span className="education-mark" aria-hidden="true">学</span>
        <div className="education-main">
          <h3>{education.school}</h3>
          <p>{education.major} · {education.degree}</p>
        </div>
        <time>{education.period}</time>
      </article>
      <ul className="honors-list">{honors.map(honor => <li key={honor}>{honor}</li>)}</ul>
    </section>
  );
}
