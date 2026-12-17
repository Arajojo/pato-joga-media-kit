import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import type { MouseEvent } from 'react';
import { contact } from '../data';
import { Cloud, Icon, RiotLogo, Sparkle } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export default function Hero() {
  const { scrollY } = useScroll();
  const cloudA = useTransform(scrollY, [0, 600], [0, -120]);
  const cloudB = useTransform(scrollY, [0, 600], [0, -60]);
  const photoY = useTransform(scrollY, [0, 600], [0, 60]);

  // inclinação leve da foto seguindo o mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 14 });
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <section className="hero" id="topo">
      <motion.div className="hero__cloud hero__cloud--a" style={{ y: cloudA }}><Cloud width={260} className="drift" /></motion.div>
      <motion.div className="hero__cloud hero__cloud--b" style={{ y: cloudB }}><Cloud width={190} className="drift drift--slow" /></motion.div>
      <motion.div className="hero__cloud hero__cloud--c" style={{ y: cloudB }}><Cloud width={150} className="drift" /></motion.div>
      <Sparkle className="hero__spark hero__spark--a twinkle" size={44} />
      <Sparkle className="hero__spark hero__spark--b twinkle twinkle--late" size={30} />

      <div className="container hero__grid">
        <motion.div className="hero__copy" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}>
          <motion.div variants={item} className="hero__tags">
            <span className="pill pill--white tilt-l">MEDIA KIT 2026</span>
            <span className="pill pill--white tilt-r">{contact.handle}</span>
          </motion.div>
          <motion.h1 variants={item} className="hero__title outlined">
            <span>PATO</span>
            <span>JOGA</span>
          </motion.h1>
          <motion.p variants={item} className="bubble">
            Trazendo alegria para o seu dia: clipes, memes e muito VALORANT!
          </motion.p>
          <motion.div variants={item} className="riot-banner">
            <RiotLogo size={54} ring={3} />
            <div>
              <span className="riot-banner__kicker">PARCEIRO OFICIAL</span>
              <span className="riot-banner__title">RIOT GAMES · VALORANT</span>
            </div>
            <span className="riot-banner__tag">#valorantpartner</span>
          </motion.div>
          <motion.div variants={item} className="hero__ctas">
            <a className="btn btn--yellow" href="#contato">Fazer parceria <Icon name="arrow" size={20} /></a>
            <a className="btn btn--white" href="#numeros">Ver os números</a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <div className="sunburst spin" aria-hidden="true" />
          <motion.div className="hero__photo" style={{ rotateX: rx, rotateY: ry }}>
            <img src="/img/perfil.webp" alt="Pato Joga com o pato de pelúcia" />
          </motion.div>
          <motion.img
            className="hero__duck bob"
            src="/img/pato-corpo.png"
            alt=""
            initial={{ opacity: 0, x: -40, rotate: -30 }}
            animate={{ opacity: 1, x: 0, rotate: -8 }}
            transition={{ duration: 0.8, delay: 0.9, type: 'spring', bounce: 0.5 }}
          />
        </motion.div>
      </div>
    </section>
  );
}
