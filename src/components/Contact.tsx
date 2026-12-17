import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { contact } from '../data';
import { Cloud, Icon, RiotLogo } from './ui';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section className="section contact" id="contato">
      <Cloud className="contact__cloud drift" width={200} />
      <div className="container">
        <div className="contact__wrap">
          <motion.img
            className="contact__duck"
            src="/img/pato-espiando.webp"
            alt=""
            initial={{ y: 120 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ type: 'spring', bounce: 0.45, duration: 0.9, delay: 0.3 }}
          />
          <motion.div
            className="card contact__card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="kicker">Fala com o Pato</span>
            <h2 className="outlined contact__title">VAMOS CRIAR JUNTOS?</h2>
            <div className="contact__mail">
              <a href={`mailto:${contact.email}`} className="contact__email">{contact.email}</a>
              <button className="btn btn--yellow btn--sm" onClick={copy} aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'ok' : 'copy'}
                    className="btn__swap"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Icon name={copied ? 'check' : 'copy'} size={18} />
                    {copied ? 'Copiado!' : 'Copiar e-mail'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
            <div className="contact__links">
              {contact.links.map((l) => (
                <a key={l.name} className="btn btn--white btn--sm" href={l.url} target="_blank" rel="noreferrer">
                  {l.name} <Icon name="arrow" size={16} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <span className="footer__riot"><RiotLogo size={24} /> Parceiro oficial Riot Games</span>
          <span>Pato Joga · Media kit 2026 · {contact.handle}</span>
        </div>
      </footer>
    </section>
  );
}
