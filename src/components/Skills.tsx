import { motion } from 'framer-motion';
import { skillGroups, icons } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow">
            <icons.Zap size={14} className="text-brand-purple" />
            Skills
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">
            My technical <span className="text-gradient">toolkit</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            A categorized view of the languages, libraries, and tools I use to
            build machine learning solutions.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative glass gradient-border rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <div
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${group.accent} text-white shadow-glow transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-brand-blue/40 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}

          {/* Decorative CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="relative flex flex-col justify-center rounded-2xl bg-gradient-to-br from-brand-blue/15 to-brand-purple/15 p-6 text-center"
          >
            <icons.Sparkles className="mx-auto mb-3 text-brand-cyan" size={28} />
            <p className="font-display text-lg font-semibold text-white">
              Always learning
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Currently exploring PyTorch and deep neural networks.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
