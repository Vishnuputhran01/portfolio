import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { portfolioData } from '../data';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const { contact, socials } = portfolioData;
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in all fields before sending.' });
      return;
    }

    setStatus({ type: 'sending', text: 'Dispatching message...' });

    try {
      if (contact.formspreeEndpoint) {
        const res = await fetch(contact.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formState),
        });
        if (!res.ok) throw new Error('Formspree delivery failed');
        setStatus({ type: 'success', text: 'Message received. I will reply shortly.' });
        setFormState({ name: '', email: '', message: '' });
        return;
      }

      if (contact.emailjs?.serviceId && contact.emailjs?.templateId && contact.emailjs?.publicKey) {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: contact.emailjs.serviceId,
            template_id: contact.emailjs.templateId,
            user_id: contact.emailjs.publicKey,
            template_params: {
              from_name: formState.name,
              from_email: formState.email,
              message: formState.message,
            },
          }),
        });
        if (!res.ok) throw new Error('EmailJS delivery failed');
        setStatus({ type: 'success', text: 'Message sent via EmailJS. Thank you!' });
        setFormState({ name: '', email: '', message: '' });
        return;
      }

      // Clean mailto fallback when Formspree/EmailJS keys are not yet configured
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'success',
        text: 'Opening your mail client with a pre-filled draft. You can also copy my email directly.',
      });
    } catch {
      setStatus({
        type: 'error',
        text: `Unable to send right now. Please email ${contact.email} directly.`,
      });
    }
  };

  const iconFor = (name) => {
    if (name === 'GitHub') return <Github className="h-4 w-4" />;
    if (name === 'LinkedIn') return <Linkedin className="h-4 w-4" />;
    return <Mail className="h-4 w-4" />;
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 lg:grid-cols-12"
        >
          {/* Left Info */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              {contact.badge}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {contact.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {contact.subtitle}
            </p>

            {/* Quick Copy Email Box */}
            <div className="glass-card mt-7 flex items-center justify-between gap-3 rounded-xl p-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Direct Email
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="block truncate font-mono text-sm font-medium text-slate-900 hover:text-cyan-500 dark:text-slate-100"
                >
                  {contact.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Cards */}
            <div className="mt-5 space-y-2.5">
              {socials.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.name === 'Email' ? undefined : '_blank'}
                  rel={item.name === 'Email' ? undefined : 'noopener noreferrer'}
                  className="glass-card flex items-center justify-between rounded-xl px-4 py-3 text-sm transition hover:-translate-y-0.5 hover:border-cyan-500/40"
                >
                  <span className="flex items-center gap-3 font-medium text-slate-800 dark:text-slate-200">
                    <span className="text-cyan-600 dark:text-cyan-400">{iconFor(item.name)}</span>
                    {item.name}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-card gradient-border-card rounded-2xl p-6 sm:p-8"
              noValidate
            >
              <div className="mb-6 flex items-center justify-between border-b border-slate-200/70 pb-4 dark:border-slate-800/80">
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  ENCRYPTED_DISPATCH // CONTACT_FORM
                </span>
                <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  TLS_READY
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Recruiter or Engineer"
                    className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about the backend, payments, or security role you're hiring for..."
                  className="w-full resize-y rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-cyan-400"
                />
              </div>

              {status.type !== 'idle' && (
                <p
                  role="status"
                  className={`mt-4 rounded-lg px-3.5 py-2.5 font-mono text-xs ${
                    status.type === 'error'
                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-300'
                      : status.type === 'success'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                  }`}
                >
                  {status.text}
                </p>
              )}

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="hidden font-mono text-[11px] text-slate-500 dark:text-slate-400 sm:inline">
                  Tip: Try Konami code or type <kbd className="rounded bg-slate-200 px-1.5 py-0.5 dark:bg-slate-800">sudo</kbd>
                </span>
                <MagneticButton
                  type="submit"
                  disabled={status.type === 'sending'}
                  className="ml-auto inline-flex items-center gap-2 rounded-xl bg-cyber-gradient px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_8px_24px_rgba(34,211,238,0.25)] transition hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{status.type === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </MagneticButton>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
