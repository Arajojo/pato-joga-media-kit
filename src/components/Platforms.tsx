import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { platforms } from '../data';
import { GrowBar, Icon, SectionTitle } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Platforms() {
  const [active, setActive] = useState(platforms[0].id);
  const p = platforms.find((x) => x.id === active)!;

  return (
    <section className="section section--dots" id="plataformas">
      <div className="container">
        <SectionTitle kicker="Plataformas" title="ONDE O PATO JOGA">
          Escolha a rede pra ver os números completos.
        </SectionTitle>

        <div className="tabs" role="tablist" aria-label="Plataformas">
          {platforms.map((x) => (
            <button
              key={x.id}
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={active === x.id}
              aria-controls={`panel-${x.id}`}
              className={`tab ${active === x.id ? 'tab--active' : ''}`}
              onClick={() => setActive(x.id)}
            >
              {active === x.id && (
                <motion.span layoutId="tab-pill" className="tab__pill" transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }} />
              )}
              <span className="tab__label">{x.name}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            role="tabpanel"
            id={`panel-${p.id}`}
            aria-labelledby={`tab-${p.id}`}
            className="panel"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="panel__head">
              <div>
                <h3 className="panel__name outlined">{p.name.toUpperCase()}</h3>
                <span className="pill pill--white">{p.period}</span>
              </div>
              <a className="card card--yellow panel__followers" href={p.url} target="_blank" rel="noreferrer">
                <span className="panel__followers-value">{p.followers}</span>
                <span className="panel__followers-label">{p.followersLabel}</span>
                <span className="panel__followers-link">Ver perfil <Icon name="arrow" size={16} /></span>
              </a>
            </div>

            <div className={`metrics metrics--${p.metrics.length}`}>
              {p.metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  className="card metric"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.45, ease }}
                  whileHover={{ y: -5 }}
                >
                  <span className="metric__value">{m.value}</span>
                  <span className="metric__label">{m.label}</span>
                </motion.div>
              ))}
            </div>

            {p.highlights.length > 0 && (
              <div className="card card--yellow band">
                {p.highlights.map((h) => (
                  <div key={h.label} className="band__item">
                    <span className="band__value">{h.value}</span>
                    <span className="band__label">{h.label}</span>
                  </div>
                ))}
              </div>
            )}

            {p.bars.length > 0 && (
              <div className={`split ${p.bars.length === 1 ? 'split--with-facts' : ''}`}>
                {p.bars.map((group, gi) => (
                  <div key={group.title} className="card bars">
                    <h4>{group.title}</h4>
                    {group.items.map((b, i) => (
                      <div key={b.label} className="bars__row">
                        <div className="bars__meta"><span>{b.label}</span><span>{b.display}</span></div>
                        <GrowBar value={b.value} tone={gi === 1 ? 'yellow' : 'blue'} delay={0.1 * i} />
                      </div>
                    ))}
                  </div>
                ))}
                {p.bars.length === 1 && (
                  <div className="facts facts--stack">
                    {p.facts.map((f) => (
                      <div key={f.title} className="card fact">
                        <h4>{f.title}</h4>
                        <span className="fact__value">{f.value}</span>
                        <span className="fact__note">{f.note}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {p.bars.length !== 1 && p.facts.length > 0 && (
              <div className="facts">
                {p.facts.map((f) => (
                  <div key={f.title} className="card fact">
                    <h4>{f.title}</h4>
                    <span className="fact__value">{f.value}</span>
                    <span className="fact__note">{f.note}</span>
                  </div>
                ))}
              </div>
            )}

            {p.videos && (
              <div className="card videos">
                <h4>Vídeos em destaque</h4>
                <ol>
                  {p.videos.map((v, i) => (
                    <motion.li
                      key={v.title}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.08, duration: 0.4, ease }}
                    >
                      <span className="videos__n">{i + 1}</span>
                      <span className="videos__title">{v.title}</span>
                      <span className="videos__views">{v.views}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
