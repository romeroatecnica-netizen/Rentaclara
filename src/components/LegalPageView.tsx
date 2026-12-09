import {ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Mail, Send} from 'lucide-react';
import {useState} from 'react';
import type {LegalPagesCopy} from '../i18n/legal';
import type {PageId} from '../types';

interface LegalPageViewProps {
  page: Exclude<PageId, 'home'>;
  copy: LegalPagesCopy;
  isRtl: boolean;
  onBackHome: () => void;
  onOpenCookieSettings: () => void;
}

export function LegalPageView({
  page,
  copy,
  isRtl,
  onBackHome,
  onOpenCookieSettings,
}: LegalPageViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(copy.contact.topics[0] ?? '');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'err' | 'sent' | 'copied'>('idle');

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const buildMailtoHref = () => {
    const subject = `[RentaClara] ${topic || 'Consulta'} — ${name.trim() || 'Usuario'}`;
    const body = `Nombre: ${name.trim()}\nCorreo de respuesta: ${email.trim()}\nMotivo: ${topic}\n\nMensaje:\n${message.trim()}`;
    return `mailto:contacto@bastelar.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 5) {
      setFormStatus('err');
      return;
    }
    setFormStatus('sent');
    window.location.href = buildMailtoHref();
  };

  const handleCopyContact = async () => {
    const text = `Para: contacto@bastelar.com\nAsunto: [RentaClara] ${topic}\nDe: ${name} (${email})\n\n${message}`;
    try {
      await navigator.clipboard.writeText(text);
      setFormStatus('copied');
    } catch {
      setFormStatus('err');
    }
  };

  return (
    <section className="max-w-4xl mx-auto w-full space-y-6">
      <div>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 transition-colors cursor-pointer"
        >
          <BackIcon className="w-4 h-4" aria-hidden="true" />
          <span>{copy.nav.backToSimulator}</span>
        </button>
      </div>

      {page === 'about' && (
        <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 balance-headline">
              {copy.about.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600">{copy.about.subtitle}</p>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            {copy.about.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">{copy.about.editorialCriteriaTitle}</h2>
            <ul className="space-y-2 text-sm text-slate-700 list-disc ps-5">
              {copy.about.editorialCriteria.map((item) => (
                <li key={item.slice(0, 28)} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      )}

      {page === 'legal' && (
        <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 balance-headline">
              {copy.legal.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600">{copy.legal.subtitle}</p>
          </div>

          <dl className="divide-y divide-slate-200 border border-slate-200 rounded-lg px-4 text-sm">
            {copy.legal.identityRows.map((row) => (
              <div
                key={row.label}
                className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
              >
                <dt className="font-semibold text-slate-700">{row.label}</dt>
                <dd className="text-slate-900">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-5">
            {copy.legal.sections.map((sec) => (
              <section key={sec.heading} className="space-y-1.5">
                <h2 className="text-base font-bold text-slate-900">{sec.heading}</h2>
                <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>
      )}

      {page === 'privacy' && (
        <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 balance-headline">
              {copy.privacy.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600">{copy.privacy.subtitle}</p>
            <p className="text-xs text-slate-500">{copy.privacy.lastUpdated}</p>
          </div>

          <div className="space-y-5">
            {copy.privacy.sections.map((sec) => (
              <section key={sec.heading} className="space-y-1.5">
                <h2 className="text-base font-bold text-slate-900">{sec.heading}</h2>
                <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
              </section>
            ))}

            <section className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-900">{copy.privacy.adsenseTitle}</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{copy.privacy.adsenseBody}</p>
              <ul className="space-y-1.5 text-sm">
                {copy.privacy.adsenseLinks.map((lnk) => (
                  <li key={lnk.url}>
                    <a
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#1E40AF] hover:underline"
                    >
                      <span>{lnk.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      )}

      {page === 'cookies' && (
        <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 balance-headline">
              {copy.cookies.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600">{copy.cookies.subtitle}</p>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">{copy.cookies.intro}</p>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-xs sm:text-sm text-start border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <tr>
                  {copy.cookies.tableHeaders.map((h) => (
                    <th key={h} className="px-4 py-2.5 font-semibold text-start">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {copy.cookies.rows.map((row) => (
                  <tr key={row[0]}>
                    <td className="px-4 py-3 font-mono text-xs text-slate-900">{row[0]}</td>
                    <td className="px-4 py-3 text-slate-700">{row[1]}</td>
                    <td className="px-4 py-3 text-slate-700">{row[2]}</td>
                    <td className="px-4 py-3 text-slate-600">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="px-4 py-2 rounded-lg bg-[#1E40AF] hover:bg-blue-900 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {copy.cookies.manageBtn}
            </button>
            <p className="text-xs text-slate-600 max-w-xl">{copy.cookies.browserNote}</p>
          </div>
        </article>
      )}

      {page === 'contact' && (
        <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 balance-headline">
              {copy.contact.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600">{copy.contact.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900">{copy.contact.reasonsTitle}</h2>
              <ul className="space-y-2 text-sm text-slate-700 list-disc ps-5">
                {copy.contact.reasons.map((reason) => (
                  <li key={reason.slice(0, 24)}>{reason}</li>
                ))}
              </ul>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <div className="text-xs font-semibold text-slate-600">
                  {copy.contact.directEmailLabel}
                </div>
                <a
                  href="mailto:contacto@bastelar.com"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#1E40AF] hover:underline"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>contacto@bastelar.com</span>
                </a>
              </div>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-3.5">
              <h2 className="text-base font-bold text-slate-900">{copy.contact.formTitle}</h2>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-700">{copy.contact.nameLabel}</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-700">{copy.contact.emailLabel}</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-700">{copy.contact.topicLabel}</span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                >
                  {copy.contact.topics.map((tp) => (
                    <option key={tp} value={tp}>
                      {tp}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-700">
                  {copy.contact.messageLabel}
                </span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </label>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E40AF] hover:bg-blue-900 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.contact.submitBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyContact}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  {formStatus === 'copied' ? (
                    <Check className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  )}
                  <span>{copy.contact.copyBtn}</span>
                </button>
              </div>

              {formStatus === 'err' && (
                <p role="alert" className="text-xs text-red-700">
                  {copy.contact.validationError}
                </p>
              )}
              {formStatus === 'sent' && (
                <p role="status" className="text-xs text-[#059669]">
                  {copy.contact.sentHint}
                </p>
              )}
              {formStatus === 'copied' && (
                <p role="status" className="text-xs text-[#059669]">
                  {copy.contact.copiedMsg}
                </p>
              )}
            </form>
          </div>
        </article>
      )}
    </section>
  );
}
