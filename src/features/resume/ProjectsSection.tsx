import { useState } from 'react';
import { practices, projects } from './data';
import { ProjectCard } from './ProjectCard';

const filters = ['全部', '签署与合同', '平台与研发'] as const;

export function ProjectsSection() {
  const [filter, setFilter] = useState<typeof filters[number]>('全部');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const signing = projects.filter(project => !project.group.startsWith('研发工具'));
  const platform = [...projects.filter(project => project.group.startsWith('研发工具')), ...practices];
  const visible = (filter === '全部' ? [...signing, ...platform] : filter === '签署与合同' ? signing : platform)
    .filter(project => [project.title, project.summary, ...project.responsibilities, ...project.stack]
      .join(' ').toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <section id="projects" className="resume-section">
      <div className="section-heading"><h2>项目与工作内容</h2></div>
      <div className="project-toolbar">
        <div className="filters" role="group" aria-label="项目分类">
          {filters.map(item => <button key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <input type="search" aria-label="搜索项目或技术" placeholder="搜索项目或技术" value={query}
          onChange={event => setQuery(event.target.value)} />
      </div>
      <div className="project-list">
        {visible.map(project => <div key={project.title} role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter') setSelected(project); }} onClick={() => setSelected(project)}><ProjectCard project={project} onViewResponsibilities={() => setSelected(project)} /></div>)}
      </div>
      {!visible.length && <p role="status">暂无匹配的项目。</p>}
      {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><article className="project-modal" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}>×</button><span className="project-group">{selected.group}</span><h2>{selected.title}</h2><p>{selected.summary}</p><h3>负责内容</h3><ul className="responsibilities">{selected.responsibilities.map(item => <li key={item}>{item}</li>)}</ul><div className="tags">{selected.stack.map(item => <span key={item}>{item}</span>)}</div></article></div>}
    </section>
  );
}
