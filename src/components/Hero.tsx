import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { profile } from '../data';

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-6 pt-28 pb-16"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-4xl text-center"
      >
        <motion.div variants={item} className="mb-6 flex justify-center">
          <span className="section-eyebrow">
            <Sparkles size={14} className="text-brand-cyan" />
            Welcome to my portfolio
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Hi, I'm{' '}
          <span className="text-gradient">{profile.name}</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 font-display text-xl font-medium text-slate-100 sm:text-2xl md:text-3xl"
        >
          {profile.title}
        </motion.p>

        <motion.p
          variants={item}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          {profile.subtitle}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#projects" className="btn-primary">
            View Projects
            <ArrowRight size={16} />
          </a>
          <a href="#contact" className="btn-primary bg-gradient-to-r from-brand-purple to-brand-violet">
            Download Resume
            <Download size={16} />
          </a>
          <a href="#contact" className="btn-ghost">
            Contact Me
            <Mail size={16} />
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-20 flex justify-center"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1.5"
            aria-label="Scroll down"
          >
            <span className="h-2 w-1 rounded-full bg-gradient-to-b from-brand-cyan to-brand-purple" />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
