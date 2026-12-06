import { FormEvent, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { profile } from '../data/portfolio';

export type ContactWalkState = 'idle' | 'approaching' | 'arrived' | 'sent';

interface ContactProps {
  walkState: ContactWalkState;
  onStartWalk: () => void;
  onMessageSent: (senderName: string) => void;
}

export default function Contact({ walkState, onStartWalk, onMessageSent }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'ok' | 'error' | null; text: string }>({
    type: null,
    text: '',
  });
  const [lastMailto, setLastMailto] = useState<string | null>(null);

  const handleFieldFocus = () => {
    if (walkState === 'idle') {
      onStartWalk();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: null, text: '' });
    onStartWalk();

    const mailtoHref = `mailto:${profile.contacts.email}?subject=${encodeURIComponent(
      `Portfolio message from ${trimmedName}`
    )}&body=${encodeURIComponent(`From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`)}`;

    try {
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });
        if (!res.ok) throw new Error('Unable to send right now.');
        setStatus({ type: 'ok', text: `Thanks ${trimmedName}! Your message has been sent.` });
      } else if (supabaseUrl && supabaseKey) {
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { error } = await supabase.from('contact_messages').insert([
          {
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          },
        ]);
        if (error) throw new Error(error.message);
        setStatus({ type: 'ok', text: `Thanks ${trimmedName}! Your message has been delivered.` });
      } else {
        try {
          const prev = JSON.parse(localStorage.getItem('abhinav_contact_drafts') || '[]');
          prev.push({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            createdAt: new Date().toISOString(),
          });
          localStorage.setItem('abhinav_contact_drafts', JSON.stringify(prev.slice(-10)));
        } catch {
          // Ignore storage error
        }
        setLastMailto(mailtoHref);
        setStatus({
          type: 'ok',
          text: `Message ready for Abhinav! You can also open it directly in your mail app below.`,
        });
      }

      onMessageSent(trimmedName);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setLastMailto(mailtoHref);
      setStatus({
        type: 'error',
        text:
          err instanceof Error
            ? `${err.message} You can still reach out via the email link below.`
            : 'Could not submit form. Please use the email link below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-3 pt-4 md:px-6">
      <section id="contact" className="editorial-section">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="flex flex-col justify-between md:col-span-5">
            <div>
              <p className="editorial-label mb-3 text-amber-400/90">05 / Connect</p>
              <h2 className="editorial-title text-4xl sm:text-6xl">
                <span className="block font-light text-zinc-200">Let&apos;s</span>
                <span className="block font-extrabold text-white">Connect</span>
              </h2>

              <p className="mt-5 text-[15px] leading-relaxed text-zinc-400">
                Open to SDE2 roles focused on distributed systems, backend infrastructure, and
                high-throughput full-stack products. Reach out directly or send a message.
              </p>

              <div className="mt-6 space-y-3 text-sm text-zinc-300">
                <a
                  href={`mailto:${profile.contacts.email}`}
                  className="inline-flex items-center gap-2 border-b border-white/20 pb-1 text-base font-medium text-white transition hover:border-amber-300 hover:text-amber-200"
                >
                  <Mail size={16} className="text-amber-400" />
                  <span>{profile.contacts.email}</span>
                  <ArrowUpRight size={15} className="text-zinc-400" />
                </a>

                <div className="flex items-center gap-2 text-zinc-400">
                  <Phone size={14} className="text-amber-400/80" />
                  <span>{profile.contacts.phone}</span>
                </div>

                <div className="flex items-center gap-2 text-zinc-400">
                  <MapPin size={14} className="text-amber-400/80" />
                  <span>{profile.location}</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                <a
                  href={profile.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-black"
                >
                  LinkedIn <ArrowUpRight size={13} />
                </a>
                <a
                  href={profile.contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-black"
                >
                  GitHub <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-card flex flex-col gap-5 p-6 sm:p-8 md:col-span-7"
          >
            <div className="flex items-center justify-between">
              <p className="editorial-label text-zinc-200">Send a message</p>
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                {walkState === 'sent'
                  ? 'Delivered'
                  : walkState === 'approaching' || walkState === 'arrived'
                    ? 'Hey !!'
                    : 'Ready'}
              </span>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="editorial-label">Name</span>
              <input
                type="text"
                name="name"
                maxLength={100}
                required
                value={name}
                onFocus={handleFieldFocus}
                onChange={(e) => {
                  handleFieldFocus();
                  setName(e.target.value);
                }}
                placeholder="Your name"
                className="border-b border-white/15 bg-transparent py-2.5 text-base text-white placeholder:text-zinc-600 focus:border-amber-300 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="editorial-label">Email</span>
              <input
                type="email"
                name="email"
                maxLength={200}
                required
                value={email}
                onFocus={handleFieldFocus}
                onChange={(e) => {
                  handleFieldFocus();
                  setEmail(e.target.value);
                }}
                placeholder="you@example.com"
                className="border-b border-white/15 bg-transparent py-2.5 text-base text-white placeholder:text-zinc-600 focus:border-amber-300 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="editorial-label">Message</span>
              <textarea
                name="message"
                rows={4}
                maxLength={2000}
                required
                value={message}
                onFocus={handleFieldFocus}
                onChange={(e) => {
                  handleFieldFocus();
                  setMessage(e.target.value);
                }}
                placeholder="Tell me about what you're building..."
                className="resize-y border-b border-white/15 bg-transparent py-2.5 text-base text-white placeholder:text-zinc-600 focus:border-amber-300 focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 flex w-full items-center justify-between rounded-sm bg-[#ececec] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0d0d0d] transition hover:-translate-y-0.5 hover:bg-amber-300 disabled:cursor-wait disabled:opacity-60"
            >
              <span>{submitting ? 'Sending...' : 'Send message'}</span>
              <ArrowRight size={15} />
            </button>

            {status.text && (
              <div
                role="status"
                className={`flex flex-col gap-2 text-sm ${status.type === 'ok' ? 'text-emerald-300' : 'text-rose-300'
                  }`}
              >
                <p className="flex items-center gap-2">
                  {status.type === 'ok' && <CheckCircle2 size={15} className="shrink-0" />}
                  <span>{status.text}</span>
                </p>
                {lastMailto && (
                  <a
                    href={lastMailto}
                    className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-3.5 py-1 text-xs font-medium text-amber-200 hover:bg-amber-400/20"
                  >
                    Open in Mail App <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
