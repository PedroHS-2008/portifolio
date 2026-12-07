import { useEffect, useState } from 'react';
import { ArrowUpRight, CloseIcon, MenuIcon } from './Icons';

const navItems = [
  { label: 'Sobre', href: '#about' },
  { label: 'Projetos', href: '#projects' },
  { label: 'Stack', href: '#skills' },
  { label: 'Trajetória', href: '#experience' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems.map((item) => document.querySelector(item.href)).filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
      }),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 900) setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`site-header ${isScrolled || isMenuOpen ? 'site-header--solid' : ''}`}>
      <div className="site-container header-inner">
        <a className="brand" href="#hero" onClick={closeMenu} aria-label="Pedro Henrique — início">
          <span>PH</span><i>.</i>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} className={activeSection === item.href ? 'active' : ''}>
              <span>0{index + 1}</span>{item.label}
            </a>
          ))}
        </nav>

        <a className="header-contact" href="#contact">Vamos conversar <ArrowUpRight /></a>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${isMenuOpen ? 'is-open' : ''}`} aria-hidden={!isMenuOpen}>
        <nav className="site-container mobile-nav" aria-label="Navegação mobile">
          <p className="micro-label">Navegação</p>
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
              <span>0{index + 1}</span>{item.label}<ArrowUpRight />
            </a>
          ))}
          <a className="mobile-nav__contact" href="#contact" onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
            Iniciar uma conversa <ArrowUpRight />
          </a>
          <div className="mobile-menu__footer">
            <span>São Paulo, Brasil</span><span>Disponível para oportunidades</span>
          </div>
        </nav>
      </div>
    </header>
  );
}