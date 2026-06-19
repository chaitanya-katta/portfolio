import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { leetcode, icons } from '../data';

export default function Journey() {
  return (
    <section id="journey" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow">
            <icons.Trophy size={14} className="text-brand-purple" />
            Problem Solving Journey
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">
            DSA <span className="text-gradient">milestones</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Stat card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 p-8"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-purple/30 blur-2xl" />
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple text-white shadow-glow">
                <Trophy size={22} />
              </span>
              <p className="mt-6 font-display text-6xl font-bold text-gradient">
                {leetcode.solved}
              </p>
              <p className="mt-1 text-sm uppercase tracking-wider text-slate-400">
                Problems Solved on LeetCode
              </p>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                Topics Covered
              </p>
              <div className="flex flex-wrap gap-2">
                {leetcode.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* vertical line */}
              <div className="absolute left-[19px] top-2 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-brand-blue via-brand-purple to-transparent" />
              <ul className="space-y-6">
                {leetcode.milestones.map((m, i) => (
                  <motion.li
                    key={m.label}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative pl-12"
                  >
                    <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full bg-ink-800 ring-2 ring-brand-blue/40">
                      <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple shadow-glow" />
                    </span>
                    <div className="glass gradient-border rounded-2xl p-5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-base font-semibold text-white">
                          {m.label}
                        </h3>
                        <span className="rounded-full bg-gradient-to-r from-brand-blue/20 to-brand-purple/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-200">
                          {m.tag}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {m.desc}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
