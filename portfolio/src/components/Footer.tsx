import { ArrowUpRight } from './Icons';
import { socialLinks } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <a className="brand" href="#hero" aria-label="Voltar ao início"><span>PH</span><i>.</i></a>
          <p>Backend, automação e soluções<br />construídas com intenção.</p>
          <a className="back-to-top" href="#hero">Voltar ao topo <ArrowUpRight /></a>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Pedro Henrique</p>
          <div className="footer-socials">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                {link.label}<ArrowUpRight />
              </a>
            ))}
          </div>
          <p>React · Vite · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}