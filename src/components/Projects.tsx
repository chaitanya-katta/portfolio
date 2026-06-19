import { motion } from 'framer-motion';
import { Github, ExternalLink, Check } from 'lucide-react';
import { projects, icons, socials, type Project } from '../data';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = icons[project.icon];
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl glass gradient-border transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.07]"
    >
      {/* Glow accent */}
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${project.accent} opacity-20 blur-3xl transition-opacity duration-300 group-hover:opacity-40`}
      />

      <div className="relative p-8">
        <div className="flex items-start justify-between">
          <span
            className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${project.accent} text-white shadow-glow transition-transform duration-300 group-hover:scale-105`}
          >
            <Icon size={26} />
          </span>
          <span className="rounded-full glass px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-slate-300">
            Featured
          </span>
        </div>

        <h3 className="mt-6 font-display text-2xl font-bold text-white">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-brand-cyan"
            >
              {t}
            </span>
          ))}
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-2">
          {project.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br ${project.accent} text-white`}
              >
                <Check size={10} strokeWidth={3} />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex items-center gap-3 border-t border-white/[0.06] p-6">
        <a
          href={socials.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl glass px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          <Github size={16} /> Code
        </a>
        <a
          href="#projects"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition-all hover:shadow-glow-purple"
        >
          <ExternalLink size={16} /> Demo
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow">
            <icons.Layers size={14} className="text-brand-cyan" />
            Featured Projects
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">
            Things I've <span className="text-gradient">built</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            A selection of machine learning projects — from predictive regression
            to text classification.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
