import { motion } from 'motion/react';
import { contact, events } from '../data';
import { Icon, Reveal, SectionTitle, Sparkle } from './ui';

export default function Events() {
  return (
    <section className="section" id="eventos">
      <Sparkle className="events__spark twinkle" size={38} />
      <div className="container">
        <SectionTitle kicker="Eventos" title="ONDE O PATO JÁ MARCOU PRESENÇA" />

        <div className="events">
          {events.map((ev, i) => (
            <motion.article
              key={ev.name}
              className="card event"
              initial={{ opacity: 0, y: 50, rotate: i % 2 ? 1.5 : -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 0.6 : -0.6 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
            >
              <div className="event__text">
                <h3>{ev.name}</h3>
                <span className="event__place">{ev.place}</span>
                <p>{ev.text}</p>
              </div>
              <div className="event__photos">
                {ev.photos.map((src, k) => (
                  <motion.figure
                    key={src}
                    className="event__photo"
                    whileHover={{ scale: 1.04, rotate: k ? 2 : -2, zIndex: 2 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  >
                    <img src={src} alt={`Pato Joga em ${ev.name}`} loading="lazy" />
                  </motion.figure>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal className="card card--yellow cta-strip">
          <div>
            <h3>Leve o Pato pro seu evento!</h3>
            <p>Presença, cobertura ao vivo e ativações de marca</p>
          </div>
          <a className="btn btn--white" href={`mailto:${contact.email}`}><Icon name="mail" size={20} /> Chamar no e-mail</a>
        </Reveal>
      </div>
    </section>
  );
}
