import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { roadmap, icons } from '../data';

const statusStyles: Record<string, { dot: string; ring: string; label: string }> = {
  done: {
    dot: 'bg-gradient-to-br from-brand-blue to-brand-purple',
    ring: 'ring-brand-blue/40',
    label: 'Completed',
  },
  active: {
    dot: 'bg-gradient-to-br from-brand-cyan to-brand-purple',
    ring: 'ring-brand-cyan/60 shadow-glow',
    label: 'In Progress',
  },
  todo: {
    dot: 'bg-slate-600',
    ring: 'ring-white/10',
    label: 'Upcoming',
  },
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow">
            <icons.GraduationCap size={14} className="text-brand-cyan" />
            Learning Roadmap
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">
            My path into <span className="text-gradient">AI</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            A step-by-step view of my journey from Python fundamentals to
            end-to-end AI systems.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-2xl">
          {/* central line */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-brand-blue via-brand-purple to-transparent" />

          <ul className="space-y-8">
            {roadmap.map((step, i) => {
              const s = statusStyles[step.status];
              const isLeft = i % 2 === 0;
              return (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative flex ${isLeft ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`w-[calc(50%-2.5rem)] ${isLeft ? 'text-right' : ''}`}>
                    <div
                      className={`glass gradient-border rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 ${
                        step.status === 'active'
                          ? 'ring-1 ring-brand-cyan/40'
                          : ''
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 ${
                          isLeft ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <h3 className="font-display text-lg font-semibold text-white">
                          {step.title}
                        </h3>
                        {step.status === 'done' && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-purple text-white">
                            <Check size={12} strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm text-slate-400">{step.desc}</p>
                      <span
                        className={`mt-3 inline-block rounded-full bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          step.status === 'active'
                            ? 'text-brand-cyan'
                            : step.status === 'done'
                            ? 'text-slate-300'
                            : 'text-slate-500'
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  </div>

                  {/* center node */}
                  <span
                    className={`absolute left-1/2 top-6 -translate-x-1/2 flex h-5 w-5 items-center justify-center rounded-full ring-2 ${s.ring} bg-ink-900`}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} />
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
