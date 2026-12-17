import { motion } from 'motion/react';
import { about, headline } from '../data';
import { CountUp, Reveal, SectionTitle } from './ui';

export default function Stats() {
  return (
    <section className="section" id="numeros">
      <div className="container">
        <SectionTitle kicker="Em números" title="O PATO EM ALTA">
          Resultados reais do TikTok, Instagram e YouTube.
        </SectionTitle>

        <div className="stats">
          {headline.map((s, i) => (
            <motion.div
              key={s.label}
              className={`card stat ${i === 0 || i === 3 ? 'card--yellow' : ''}`}
              initial={{ opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, type: 'spring', bounce: 0.35 }}
              whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }}
            >
              <span className="stat__value"><CountUp value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} /></span>
              <span className="stat__label">{s.label}</span>
              <span className="stat__note">{s.note}</span>
            </motion.div>
          ))}
        </div>

        <Reveal className="card about">
          <img className="about__duck" src="/img/pato-espiando.webp" alt="" />
          <h3>Quem é o Pato?</h3>
          <p>{about.text}</p>
          <ul className="chips">
            {about.chips.map((c) => <li key={c} className="chip">{c}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
