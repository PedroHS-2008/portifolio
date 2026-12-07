import { ArrowRight, ArrowUpRight, GithubIcon } from './Icons';
import { SectionHeader } from './SectionHeader';
import { featuredProjects, otherProjects, type Project } from '../data/portfolio';

export function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="site-container">
        <SectionHeader
          index="02"
          eyebrow="Projetos selecionados"
          title="Ideias que saíram do editor e ganharam função."
          description="Projetos construídos para resolver problemas reais, unindo backend, dados, automação e produto."
        />

        <div className="project-list">
          {featuredProjects.map((project, index) => (
            <ProjectFeature key={project.title} project={project} index={index} />
          ))}
        </div>

        <div className="other-projects" data-reveal>
          <div className="other-projects__heading">
            <h3>Outros estudos & projetos</h3>
            <a className="text-link" href="https://github.com/PedroHS-2008" target="_blank" rel="noreferrer">
              GitHub completo <GithubIcon />
            </a>
          </div>
          {otherProjects.map((project, index) => (
            <a className="project-row" href="https://github.com/PedroHS-2008" target="_blank" rel="noreferrer" key={project.title}>
              <span className="project-row__index">0{index + 4}</span>
              <div><h4>{project.title}</h4><p>{project.tech}</p></div>
              <span className="project-row__category">{project.category}</span>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectFeature({ project, index }: { project: Project; index: number }) {
  return (
    <a className="project-feature" href={project.link} target="_blank" rel="noreferrer" data-reveal>
      <ProjectVisual type={project.visual} index={index} />
      <div className="project-feature__content">
        <div className="project-meta"><span>0{index + 1}</span><span>{project.category}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul aria-label="Tecnologias utilizadas">
          {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <span className="project-link">Explorar projeto <ArrowRight /></span>
      </div>
    </a>
  );
}

function ProjectVisual({ type, index }: { type: string; index: number }) {
  return (
    <div className={`project-visual project-visual--${type}`} aria-hidden="true">
      <div className="visual-chrome"><span /><span /><span /><i>PH / 0{index + 1}</i></div>
      {type === 'system' && (
        <div className="visual-dashboard">
          <div className="visual-sidebar" />
          <div className="visual-dashboard__main"><span /><span /><span /><div className="visual-chart"><i /><i /><i /><i /><i /></div></div>
        </div>
      )}
      {type === 'mobile' && (
        <div className="visual-phone"><div className="visual-phone__speaker" /><strong>focus.</strong><span /><span /><span /><button tabIndex={-1}>começar</button></div>
      )}
      {type === 'automation' && (
        <div className="visual-nodes">
          <span>INPUT</span><i /><span>N8N</span><i /><span>LLM</span><i /><span>SAC</span>
        </div>
      )}
      <span className="visual-watermark">0{index + 1}</span>
    </div>
  );
}