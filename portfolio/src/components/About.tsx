import { SectionHeader } from './SectionHeader';

const facts = [
  { value: '18', label: 'anos', detail: 'Aprendizado consistente e prática desde cedo.' },
  { value: '04', label: 'áreas de foco', detail: 'Backend, cloud, automação e IA aplicada.' },
  { value: '2030', label: 'conclusão prevista', detail: 'Ciência da Computação na USTJ.' },
];

export function About() {
  return (
    <section id="about" className="section about">
      <div className="site-container">
        <SectionHeader index="01" eyebrow="Sobre" title="Código com contexto. Tecnologia com propósito." />

        <div className="about-grid">
          <p className="about-statement" data-reveal>
            Eu não quero apenas escrever código. Quero entender o problema e construir <em>a solução certa.</em>
          </p>
          <div className="about-copy" data-reveal>
            <p>Sou Pedro Henrique, desenvolvedor backend e estudante de Ciência da Computação. Comecei a trabalhar aos 14 anos e, desde então, transformei cada experiência em repertório para criar soluções melhores.</p>
            <p>Em 2025, um chatbot desenvolvido com Python, GCP, Firebase e N8N mudou minha direção profissional: saí da área administrativa para o estágio em Engenharia de Software.</p>
            <div className="about-principles">
              <span>Arquitetura limpa</span><span>Automação inteligente</span><span>Aprendizado contínuo</span>
            </div>
          </div>
        </div>

        <div className="facts-grid" data-reveal>
          {facts.map((fact) => (
            <article key={fact.label} className="fact">
              <div><strong>{fact.value}</strong><span>{fact.label}</span></div>
              <p>{fact.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}