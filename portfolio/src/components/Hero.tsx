import type { PointerEvent } from 'react';
import { ArrowDown, ArrowUpRight } from './Icons';

export function Hero() {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
  };

  return (
    <section id="hero" className="hero" onPointerMove={handlePointerMove}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-signal" aria-hidden="true">
        <div className="signal-orbit signal-orbit--outer"><span>JAVA</span><span>CLOUD</span></div>
        <div className="signal-orbit signal-orbit--inner"><span>API</span><span>IA</span></div>
        <div className="signal-core">&lt;PH /&gt;</div>
      </div>

      <div className="site-container hero-inner">
        <div className="hero-kicker hero-enter">
          <span className="status-dot" />
          Backend developer · São Paulo, BR
        </div>

        <h1 className="hero-title" aria-label="Pedro Henrique">
          <span className="hero-enter hero-enter--1">Pedro</span>
          <span className="hero-title__outline hero-enter hero-enter--2">Henrique.</span>
        </h1>

        <div className="hero-bottom hero-enter hero-enter--3">
          <p className="hero-intro">
            Desenvolvo <strong>sistemas, APIs e automações</strong> que transformam processos complexos em experiências simples.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#projects">Explorar projetos <ArrowDown /></a>
            <a className="text-link" href="#contact">Entrar em contato <ArrowUpRight /></a>
          </div>
        </div>

        <div className="hero-footer hero-enter hero-enter--4">
          <div><span>Formação</span><strong>Ciência da Computação · USTJ</strong></div>
          <div><span>Foco atual</span><strong>Java · Spring Boot · IA aplicada</strong></div>
          <div><span>Status</span><strong className="availability"><i /> Aberto a oportunidades</strong></div>
        </div>
      </div>

      <a className="scroll-hint" href="#about" aria-label="Rolar para sobre mim">
        <span>Scroll para explorar</span><ArrowDown />
      </a>
    </section>
  );
}