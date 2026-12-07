import { SectionHeader } from './SectionHeader';
import { skillGroups } from '../data/portfolio';

const marqueeItems = ['Java', 'Spring Boot', 'Python', 'TypeScript', 'React', 'PostgreSQL', 'Docker', 'GCP', 'RAG', 'N8N'];

export function Skills() {
  return (
    <>
      <div className="tech-marquee" aria-hidden="true">
        <div className="tech-marquee__track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => <span key={`${item}-${index}`}>{item}<i>✳</i></span>)}
        </div>
      </div>
      <section id="skills" className="section skills">
        <div className="site-container">
          <SectionHeader
            index="03"
            eyebrow="Stack & capacidades"
            title="Ferramentas mudam. Fundamentos permanecem."
            description="Meu ecossistema para projetar, construir e colocar software em produção. Sem métricas inventadas — apenas o que uso e continuo aprofundando."
          />

          <div className="skills-list">
            {skillGroups.map((group, index) => (
              <article className="skill-group" key={group.title} data-reveal>
                <span className="skill-group__index">0{index + 1}</span>
                <div className="skill-group__title"><h3>{group.title}</h3><p>{group.description}</p></div>
                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </article>
            ))}
          </div>

          <div className="principles-line" data-reveal>
            <span>Também no meu dia a dia</span>
            <p>Clean Code · SOLID · Design Patterns · Testes · Git Flow · Code Review · Documentação · System Design</p>
          </div>
        </div>
      </section>
    </>
  );
}