import { motion } from 'framer-motion';
import { Code2, Brain, TrendingUp } from 'lucide-react';

const paragraphs = [
  'I am a Computer Science student passionate about Machine Learning, Deep Learning, and Problem Solving.',
  'I enjoy transforming data into meaningful insights and building predictive models using Python and Scikit-Learn.',
  "Currently, I am strengthening my understanding of Deep Learning with PyTorch while continuously improving my Data Structures and Algorithms skills.",
];

const stats = [
  { icon: Code2, label: '50+ Problems', sub: 'LeetCode solved' },
  { icon: Brain, label: '5+ ML Projects', sub: 'Built & planned' },
  { icon: TrendingUp, label: '2+ Years', sub: 'Coding experience' },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow">
            <Code2 size={14} className="text-brand-blue" />
            About Me
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">
            Turning data into <span className="text-gradient">intelligence</span>
          </h2>
        </motion.div>

        <div className="glass gradient-border rounded-3xl p-8 sm:p-12">
          <div className="grid gap-8 lg:grid-cols-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="space-y-5 text-lg leading-relaxed text-slate-300">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-8"
            >
              <div className="flex flex-col gap-4">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center gap-4 rounded-2xl bg-white/[0.03] p-4"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple text-white shadow-glow">
                      <s.icon size={20} />
                    </span>
                    <div>
                      <p className="font-display text-lg font-semibold text-white">
                        {s.label}
                      </p>
                      <p className="text-sm text-slate-400">{s.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
