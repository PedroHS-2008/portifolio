import { SectionHeader } from './SectionHeader';
import { experiences } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="site-container">
        <SectionHeader
          index="04"
          eyebrow="Trajetória"
          title="Experiência construída fazendo."
          description="Da administração à engenharia: uma trajetória movida por curiosidade, iniciativa e evolução constante."
        />

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-item" key={`${experience.role}-${experience.period}`} data-reveal>
              <div className="experience-period"><span>0{index + 1}</span><p>{experience.period}</p></div>
              <div className="experience-content">
                <div className="experience-title">
                  <div><h3>{experience.role}</h3><p>{experience.company}</p></div>
                  <span>{experience.location}</span>
                </div>
                <ul>{experience.description.map((item) => <li key={item}>{item}</li>)}</ul>
                <p className="experience-tech">{experience.tech}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="education-line" data-reveal>
          <span>Formação em andamento</span>
          <div><strong>Ciência da Computação</strong><p>USTJ · Jan/2026 — Jun/Jul 2030</p></div>
          <span className="education-line__status"><i /> Em curso</span>
        </div>
      </div>
    </section>
  );
}