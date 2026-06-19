import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send, MapPin } from 'lucide-react';
import { socials, icons } from '../data';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  const channels = [
    {
      icon: Github,
      label: 'GitHub',
      value: '@chaitanya',
      href: socials.github,
      accent: 'from-slate-600 to-slate-800',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'in/chaitanya',
      href: socials.linkedin,
      accent: 'from-blue-500 to-blue-700',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'chaitanya@example.com',
      href: socials.email,
      accent: 'from-brand-purple to-brand-violet',
    },
  ];

  return (
    <section id="contact" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow">
            <icons.Mail size={14} className="text-brand-purple" />
            Contact
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">
            Let's build something <span className="text-gradient">together</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Have an opportunity, project, or idea? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-2"
          >
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl glass gradient-border p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${c.accent} text-white shadow-glow transition-transform duration-300 group-hover:scale-110`}
                >
                  <c.icon size={22} />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    {c.label}
                  </p>
                  <p className="font-display text-base font-semibold text-white">
                    {c.value}
                  </p>
                </div>
              </a>
            ))}

            <div className="flex items-center gap-3 rounded-2xl glass p-5 text-sm text-slate-400">
              <MapPin size={18} className="text-brand-cyan" />
              Available for collaboration worldwide
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-4 rounded-3xl glass gradient-border p-8 lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                placeholder="Your name"
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                Message
              </label>
              <textarea
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-brand-blue/50 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
            <button
              type="submit"
              disabled={sent}
              className="btn-primary w-full disabled:opacity-70"
            >
              {sent ? 'Message sent!' : 'Send Message'}
              <Send size={16} />
            </button>
            {sent && (
              <p className="text-center text-sm text-brand-cyan">
                Thanks for reaching out — I'll get back to you soon.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </label>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-brand-blue/50 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
      />
    </div>
  );
}
