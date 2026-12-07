import { useState, type FormEvent } from 'react';
import { ArrowUpRight, GithubIcon, LinkedinIcon, MailIcon } from './Icons';

const contactLinks = [
  { label: 'GitHub', value: '@PedroHS-2008', href: 'https://github.com/PedroHS-2008', icon: <GithubIcon /> },
  { label: 'LinkedIn', value: 'Pedro Henrique', href: 'https://www.linkedin.com/in/pedro-h-5931b1313/', icon: <LinkedinIcon /> },
  { label: 'Telefone', value: '(11) 91829-7669', href: 'tel:+5511918297669', icon: null },
];

export function Contact() {
  const [isPrepared, setIsPrepared] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const subject = String(data.get('subject') || 'Contato pelo portfólio');
    const message = String(data.get('message') || '');
    const body = `Olá Pedro,\n\n${message}\n\n—\n${name}\n${email}`;
    window.location.href = `mailto:pedrohemrike123@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setIsPrepared(true);
  };

  return (
    <section id="contact" className="section contact">
      <div className="site-container">
        <div className="contact-heading" data-reveal>
          <div className="section-heading__label"><span>05</span><span>Contato</span></div>
          <h2>Tem um problema?<br /><span>Vamos resolver.</span></h2>
          <p>Estou aberto a estágios, projetos e boas conversas sobre backend, automação e IA.</p>
          <a className="contact-email" href="mailto:pedrohemrike123@gmail.com">
            pedrohemrike123@gmail.com <ArrowUpRight />
          </a>
        </div>

        <div className="contact-layout">
          <div className="contact-details" data-reveal>
            <div className="availability-card">
              <span className="status-dot" />
              <div><strong>Disponível para novas oportunidades</strong><p>São Paulo, Brasil · Remoto ou presencial</p></div>
            </div>
            <div className="contact-links">
              {contactLinks.map((link) => (
                <a href={link.href} key={link.label} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <span>{link.icon}{link.label}</span><strong>{link.value}</strong><ArrowUpRight />
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} data-reveal>
            <div className="form-heading"><span>Mensagem direta</span><MailIcon /></div>
            <div className="form-row">
              <label>Seu nome<input name="name" type="text" placeholder="Como posso te chamar?" autoComplete="name" required /></label>
              <label>Seu e-mail<input name="email" type="email" placeholder="voce@empresa.com" autoComplete="email" required /></label>
            </div>
            <label>Assunto<input name="subject" type="text" placeholder="Oportunidade, projeto ou ideia" required /></label>
            <label>Mensagem<textarea name="message" rows={4} placeholder="Me conte um pouco sobre o que você tem em mente..." required /></label>
            <button className="button button--primary" type="submit">Preparar mensagem <ArrowUpRight /></button>
            <p className="form-note" role="status">
              {isPrepared ? 'Mensagem preparada. Seu aplicativo de e-mail deve ter sido aberto.' : 'Ao continuar, sua mensagem será aberta no seu aplicativo de e-mail.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}