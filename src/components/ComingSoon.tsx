import { motion } from 'framer-motion';
import { upcoming, icons } from '../data';

export default function ComingSoon() {
  return (
    <section id="coming-soon" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow">
            <icons.Sparkles size={14} className="text-brand-cyan" />
            Coming Soon
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">
            Future <span className="text-gradient">projects</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Planned builds I'm excited to tackle as my deep learning skills grow.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {upcoming.map((u, i) => {
            const Icon = icons[u.icon];
            return (
              <motion.div
                key={u.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-2xl glass gradient-border p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-gradient-to-br ${u.accent} opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40`}
                />
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${u.accent} text-white shadow-glow transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold text-white">
                  {u.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {u.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-brand-cyan" />
                  Planned
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
