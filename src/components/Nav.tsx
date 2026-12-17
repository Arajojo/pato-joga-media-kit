import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useState } from 'react';
import { contact } from '../data';
import { Icon } from './ui';

const links = [
  { href: '#numeros', label: 'Números' },
  { href: '#plataformas', label: 'Plataformas' },
  { href: '#eventos', label: 'Eventos' },
  { href: '#formatos', label: 'Formatos' },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <motion.nav
        className="nav__bar"
        aria-label="Navegação principal"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#topo" className="nav__logo">
          <img src="/img/perfil.webp" alt="" />
          <span>Pato Joga</span>
        </a>
        <ul className="nav__links">
          {links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <a className="btn btn--yellow btn--sm nav__cta" href="#contato">Fazer parceria</a>
        <button className="nav__toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__sheet"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <a className="btn btn--yellow" href="#contato" onClick={() => setOpen(false)}>Fazer parceria</a>
            <a className="nav__sheet-mail" href={`mailto:${contact.email}`}>{contact.email}</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
