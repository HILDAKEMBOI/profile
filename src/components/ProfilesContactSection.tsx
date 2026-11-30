import { useState, type FormEvent, type RefObject } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileCode2,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO_OWNER, PROFILE_LINKS } from '../data/portfolioData';

interface ProfilesContactSectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const PLATFORM_ICON_MAP: Record<string, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  twitter: ArrowUpRight,
  readcv: FileCode2,
};

export function ProfilesContactSection({ nameInputRef }: ProfilesContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Engineering Advisory');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please provide your name, email address, and a brief note.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Engineering Advisory');
    setMessage('');
    setSubmitted(false);
    setError(null);
  };

  return (
    <section id="profiles" className="bg-[#FAFAFA] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Professional Profiles */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-blue-600">04. Professional Profiles</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 text-balance md:text-4xl">
              Connect across engineering &amp; design channels.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              Explore source repositories, architectural writing, and career history—or reach out directly for principal engineering roles and advisory engagements.
            </p>

            {/* Direct email row with Copy button */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-4">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="h-5 w-5 shrink-0 text-zinc-500" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-xs text-zinc-500">Direct Email</div>
                  <a
                    href={`mailto:${PORTFOLIO_OWNER.email}`}
                    className="block truncate font-mono text-sm font-medium text-zinc-950 hover:text-blue-600"
                  >
                    {PORTFOLIO_OWNER.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>

            {/* External Profile Links Directory */}
            <div className="mt-6 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
              {PROFILE_LINKS.map((profile) => {
                const Icon = PLATFORM_ICON_MAP[profile.id] ?? ArrowUpRight;
                return (
                  <a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 p-5 transition-colors hover:bg-zinc-50 first:rounded-t-2xl last:rounded-b-2xl focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
                  >
                    <div className="flex items-start gap-3.5">
                      <Icon
                        className="mt-0.5 h-5 w-5 shrink-0 text-zinc-500 transition-colors group-hover:text-blue-600"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-display text-base font-semibold text-zinc-950 group-hover:text-blue-600 transition-colors">
                            {profile.platform}
                          </span>
                          <span className="font-mono text-xs text-zinc-500">
                            {profile.handle}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-zinc-600">{profile.description}</p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right column: Direct Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-8">
              <h3 className="font-display text-2xl font-bold text-zinc-950">
                Send a message
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                Available for selective principal engineering roles, architecture audits, and speaking invitations.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-6">
                  <div className="flex items-center gap-2.5 text-zinc-950">
                    <Check className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                    <h4 className="font-display text-lg font-semibold">Message prepared</h4>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    Thank you, {name}. Your inquiry regarding <span className="font-medium text-zinc-900">{topic}</span> has been recorded. You can also reach out directly at{' '}
                    <a
                      href={`mailto:${PORTFOLIO_OWNER.email}?subject=${encodeURIComponent(
                        `[${topic}] Message from ${name}`
                      )}&body=${encodeURIComponent(message)}`}
                      className="font-medium text-blue-600 underline underline-offset-2"
                    >
                      {PORTFOLIO_OWNER.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-zinc-800"
                    >
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ada Lovelace"
                      required
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-zinc-800"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ada@example.com"
                      required
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-zinc-800"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 focus:border-blue-600 focus:bg-white focus:outline-none"
                    >
                      <option value="Engineering Advisory">Engineering Advisory</option>
                      <option value="Principal Role Opportunity">Principal Role Opportunity</option>
                      <option value="Design Systems Architecture">Design Systems Architecture</option>
                      <option value="Speaking & Writing">Speaking &amp; Writing</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-zinc-800"
                    >
                      Project or Role Context
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a brief overview of your team, timeline, or technical challenge..."
                      required
                      className="mt-1.5 block w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-rose-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-600 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
