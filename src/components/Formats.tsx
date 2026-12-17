import { motion } from 'motion/react';
import { formats } from '../data';
import { Icon, SectionTitle } from './ui';

export default function Formats() {
  return (
    <section className="section section--dots" id="formatos">
      <div className="container">
        <SectionTitle kicker="Formatos" title="BORA FAZER PARCERIA?">
          O que dá pra fazer junto com a sua marca.
        </SectionTitle>
        <div className="formats">
          {formats.map((f, i) => {
            const wide = i === formats.length - 1;
            return (
              <motion.div
                key={f.title}
                className={`card format ${wide ? 'card--yellow format--wide' : ''}`}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, type: 'spring', bounce: 0.3 }}
                whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}
              >
                <span className="format__icon"><Icon name={f.icon} size={26} /></span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
