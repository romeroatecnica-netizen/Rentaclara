import type {TranslationBundle} from '../i18n';

interface RentaClaraSvgProps {
  t: TranslationBundle['svgDiagram'];
  isRtl: boolean;
}

export function RentaClaraSvg({t, isRtl}: RentaClaraSvgProps) {
  return (
    <section
      aria-label={t.title}
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print:hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
        <h2 className="text-base font-semibold text-slate-900">{t.title}</h2>
        <p className="text-xs text-slate-500">{t.subtitle}</p>
      </div>

      <div className="w-full overflow-x-auto" dir="ltr">
        <svg
          viewBox="0 0 960 190"
          role="img"
          aria-label={t.title}
          className="w-full min-w-[640px] h-auto block"
        >
          <defs>
            <marker
              id="rentaclara-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
            </marker>
          </defs>

          {/* Background track */}
          <rect
            x="4"
            y="4"
            width="952"
            height="182"
            rx="12"
            fill="#F8FAFC"
            stroke="#E2E8F0"
            strokeWidth="1"
          />

          {/* Stage 1: Inputs (Indigo accent) */}
          <g transform="translate(24, 24)">
            <rect
              width="270"
              height="142"
              rx="10"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <rect x="0" y="0" width="270" height="6" rx="3" fill="#1E40AF" />
            <text
              x="18"
              y="38"
              fill="#1E40AF"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {t.step1Title}
            </text>
            <text
              x="18"
              y="68"
              fill="#334155"
              fontSize="12.5"
              fontWeight="500"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {t.step1Line1}
            </text>
            <text
              x="18"
              y="90"
              fill="#475569"
              fontSize="12"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {t.step1Line2}
            </text>
            <line x1="18" y1="108" x2="252" y2="108" stroke="#E2E8F0" strokeWidth="1" />
            <text
              x="18"
              y="126"
              fill="#64748B"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              IRPF · 100% Client-Side
            </text>
          </g>

          {/* Arrow 1 -> 2 */}
          <line
            x1="302"
            y1="95"
            x2="338"
            y2="95"
            stroke="#1E40AF"
            strokeWidth="2"
            markerEnd="url(#rentaclara-arrow)"
          />

          {/* Stage 2: Calculation & Checklist (Emerald accent) */}
          <g transform="translate(345, 24)">
            <rect
              width="270"
              height="142"
              rx="10"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <rect x="0" y="0" width="270" height="6" rx="3" fill="#059669" />
            <text
              x="18"
              y="38"
              fill="#059669"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {t.step2Title}
            </text>
            <text
              x="18"
              y="68"
              fill="#334155"
              fontSize="12.5"
              fontWeight="500"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {t.step2Line1}
            </text>
            <text
              x="18"
              y="90"
              fill="#475569"
              fontSize="12"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {t.step2Line2}
            </text>
            <line x1="18" y1="108" x2="252" y2="108" stroke="#E2E8F0" strokeWidth="1" />
            <text
              x="18"
              y="126"
              fill="#64748B"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              localStorage · tabular-nums
            </text>
          </g>

          {/* Arrow 2 -> 3 */}
          <line
            x1="623"
            y1="95"
            x2="659"
            y2="95"
            stroke="#1E40AF"
            strokeWidth="2"
            markerEnd="url(#rentaclara-arrow)"
          />

          {/* Stage 3: Summary & Share (Amber accent) */}
          <g transform="translate(666, 24)">
            <rect
              width="270"
              height="142"
              rx="10"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <rect x="0" y="0" width="270" height="6" rx="3" fill="#D97706" />
            <text
              x="18"
              y="38"
              fill="#B45309"
              fontSize="14"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {t.step3Title}
            </text>
            <text
              x="18"
              y="68"
              fill="#334155"
              fontSize="12.5"
              fontWeight="500"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {t.step3Line1}
            </text>
            <text
              x="18"
              y="90"
              fill="#475569"
              fontSize="12"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {t.step3Line2}
            </text>
            <line x1="18" y1="108" x2="252" y2="108" stroke="#E2E8F0" strokeWidth="1" />
            <text
              x="18"
              y="126"
              fill="#64748B"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              #r=... · WhatsApp · PDF
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}
