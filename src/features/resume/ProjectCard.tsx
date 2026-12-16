import type { Project } from './data';

export function ProjectCard({ project, onViewResponsibilities }: { project: Project; onViewResponsibilities: () => void }) {
  return (
    <article className="project-card">
      <div className="project-topline">
        <span className="project-group">{project.group}</span>
      </div>
      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      <button className="project-details" onClick={onViewResponsibilities}>查看负责内容 <span aria-hidden="true">↗</span></button>
      <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
    </article>
  );
}
