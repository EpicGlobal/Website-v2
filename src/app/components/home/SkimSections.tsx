/**
 * Skim-first homepage sections (local test, Nov 5): the comparison table, who we're a fit for, and a short FAQ.
 * Every word is in the server HTML. Facts come only from the live FAQ and Knowledge Base.
 */
import Link from 'next/link';
import type { FaqLink } from '@/app/data/faqs';
import { Check, Minus, X } from 'lucide-react';
import { ACCENT, BODY, HEAD, MUTED, RULE } from '@/app/components/story/tokens';
import { CARD } from './homeStyles';

/** Each cell: good for the brand owner (yes), bad (no), plus a few words. Icon + word, so it never relies on color.
 * 'plain' is text only, for comparing approaches rather than yes/no capabilities (AI Intelligence, Nov 20). */
type Cell = { ok: boolean | 'plain'; text: string };
function Mark({ cell, strong }: { cell: Cell; strong?: boolean }) {
  if (cell.ok === 'plain') return <span className={BODY}>{cell.text}</span>;
  const Icon = cell.ok ? Check : X;
  return (
    <span className={`inline-flex items-start gap-2 ${strong ? `font-semibold ${HEAD}` : BODY}`}>
      <span
        aria-hidden="true"
        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
          cell.ok ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
        }`}
      >
        <Icon className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
      {cell.text}
    </span>
  );
}

/** The comparison table used on Home and Our Model. The first column is Epic and gets the soft highlight. */
export function MarkTable({ columns, rows, rowLabel = 'Question' }: { columns: string[]; rows: { q: string; cells: Cell[] }[]; rowLabel?: string }) {
  const EPIC = 'bg-[var(--pop)]/[0.07]';
  return (
    <>
    {/* Below 640px the table is wider than the screen and scrolls inside its box (the last column starts hidden), so a
        small hint says so. The box takes keyboard focus, so arrow keys scroll it too. */}
    <p className={`sm:hidden mb-2 text-xs font-medium ${MUTED}`} aria-hidden="true">Swipe to compare</p>
    <div role="region" aria-label={`${columns.join(' vs ')} comparison`} tabIndex={0} className={`overflow-x-auto rounded-2xl border ${RULE} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pop)]`}>
      <table className={`w-full table-fixed text-left text-sm sm:text-base ${columns.length > 3 ? 'min-w-[48rem]' : 'min-w-[38rem]'}`}>
        {/* Even columns: the question column is a bit wider, every answer column gets the same width. */}
        <colgroup>
          <col className={columns.length > 3 ? 'w-[22%]' : 'w-[28%]'} />
          {columns.map((c) => (
            <col key={c} />
          ))}
        </colgroup>
        <thead>
          <tr className={`border-b ${RULE}`}>
            <th scope="col" className="p-4"><span className="sr-only">{rowLabel}</span></th>
            {columns.map((c, i) => (
              <th key={c} scope="col" className={`p-4 align-bottom font-semibold ${i === 0 ? `${ACCENT} ${EPIC}` : HEAD}`}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.q} className={`border-b last:border-b-0 ${RULE}`}>
              <th scope="row" className={`px-4 py-5 font-medium align-top ${HEAD}`}>{r.q}</th>
              {r.cells.map((cell, i) => (
                <td key={columns[i]} className={`px-4 py-5 align-top ${i === 0 ? EPIC : ''}`}><Mark cell={cell} strong={i === 0} /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

/**
 * Homepage comparison, section 05 (Nov 17, second pass): check / X / "varies" signals instead of a text grid, so it
 * scans fast. Wide screens: one row per question, a column per model, Epic's column tinted lime. Below lg the same
 * markup stacks into one card per question with the model name beside each answer, so nothing scrolls sideways.
 * ARIA table roles keep it a table for screen readers in both layouts.
 */
/** 'vary' is the yellow "varies" signal, the same on Home and Our Model (Nov 19); 'some' is the older grey one. */
export type Sig = 'yes' | 'no' | 'some' | 'vary' | 'text';
export type Ans = { sig: Sig; text: string };
export type CompareRow = { q: string; a: Ans[] };
const MODEL_COLS = [
  { name: 'Epic', sub: 'Wholesale partner' },
  { name: 'Agency', sub: 'Marketplace agency' },
  { name: 'Distributor', sub: 'Traditional distributor' },
  { name: 'Aggregator', sub: 'Brand aggregator' },
];
const COMPARE: CompareRow[] = [
  {
    q: 'Buys your inventory',
    a: [{ sig: 'yes', text: 'Yes, at a negotiated wholesale price' }, { sig: 'no', text: 'No' }, { sig: 'yes', text: 'For resale' }, { sig: 'vary', text: 'Varies' }],
  },
  {
    q: 'Funds ads, fees and fulfillment',
    a: [{ sig: 'yes', text: 'Yes' }, { sig: 'no', text: 'No' }, { sig: 'vary', text: 'Varies' }, { sig: 'vary', text: 'Varies' }],
  },
  {
    q: 'Runs marketplace operations',
    a: [{ sig: 'yes', text: 'Yes' }, { sig: 'yes', text: 'For the brand' }, { sig: 'vary', text: 'Varies' }, { sig: 'vary', text: 'Varies' }],
  },
  {
    q: 'You keep your brand',
    a: [{ sig: 'yes', text: 'Yes' }, { sig: 'yes', text: 'Yes' }, { sig: 'yes', text: 'Yes' }, { sig: 'no', text: 'No' }],
  },
  {
    q: 'How it earns',
    a: [{ sig: 'text', text: 'Wholesale resale margin' }, { sig: 'text', text: 'Service or performance fees' }, { sig: 'text', text: 'Resale margin' }, { sig: 'text', text: 'Profits of the brands it owns' }],
  },
];

function Signal({ ans, epic }: { ans: Ans; epic?: boolean }) {
  const tone = epic ? `font-semibold ${HEAD}` : BODY;
  if (ans.sig === 'text') return <span className={`text-sm sm:text-base leading-snug ${tone}`}>{ans.text}</span>;
  const Icon = ans.sig === 'yes' ? Check : ans.sig === 'no' ? X : Minus;
  const dot =
    ans.sig === 'yes'
      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
      : ans.sig === 'no'
        ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
        : ans.sig === 'vary'
          ? 'bg-amber-400/15 text-amber-600 dark:text-amber-300'
          : 'bg-white/10 text-gray-400 light:bg-gray-100 light:text-gray-500 orange:bg-[#101828]/10 orange:text-[#101828]/60';
  return (
    <span className={`inline-flex items-start gap-2 text-sm sm:text-base leading-snug ${tone}`}>
      <span aria-hidden="true" className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${dot}`}>
        <Icon className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
      {ans.text}
    </span>
  );
}

export function CompareTable({
  columns = MODEL_COLS,
  rows = COMPARE,
  label = 'How Epic compares to agencies, distributors and aggregators',
}: { columns?: { name: string; sub: string }[]; rows?: CompareRow[]; label?: string } = {}) {
  const GRID = 'lg:grid lg:grid-cols-[minmax(0,1.2fr)_repeat(4,minmax(0,1fr))]';
  const EPIC = 'bg-[var(--pop)]/[0.08]';
  return (
    <div className="relative">
      {/* Decorative: a faint cyan glow behind the panel */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -inset-y-10 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.10),transparent_65%)] orange:hidden light:hidden" />
      <div role="table" aria-label={label} className={`relative overflow-hidden rounded-2xl border ${RULE} bg-white/[0.03] light:bg-white orange:bg-white/60`}>
        <div role="rowgroup" className="hidden lg:block">
          <div role="row" className={`${GRID} border-b ${RULE}`}>
            <span role="columnheader" className="p-5"><span className="sr-only">Question</span></span>
            {columns.map((m, i) => (
              <span key={m.name} role="columnheader" className={`p-5 ${i === 0 ? EPIC : ''}`}>
                <span className={`block text-lg font-bold ${i === 0 ? ACCENT : HEAD}`}>{m.name}</span>
                <span className={`block text-xs font-medium uppercase tracking-[0.12em] ${MUTED}`}>{m.sub}</span>
              </span>
            ))}
          </div>
        </div>
        <div role="rowgroup">
          {rows.map((r) => (
            <div key={r.q} role="row" className={`${GRID} border-b last:border-b-0 ${RULE}`}>
              <span role="rowheader" className={`block px-5 pt-5 pb-3 lg:p-5 font-semibold ${HEAD}`}>{r.q}</span>
              {r.a.map((ans, i) => (
                <span
                  key={columns[i].name}
                  role="cell"
                  className={`grid grid-cols-[7rem_minmax(0,1fr)] gap-3 px-5 py-2 last:pb-5 lg:block lg:p-5 ${i === 0 ? EPIC : ''}`}
                >
                  {/* model name beside the answer on smaller screens; the column header does this job on wide screens */}
                  <span className={`text-sm font-semibold lg:hidden ${i === 0 ? ACCENT : MUTED}`}>{columns[i].name}</span>
                  <Signal ans={ans} epic={i === 0} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const FIT_HAIR = 'border-white/10 orange:border-[#101828]/15 light:border-gray-200';
const FIT_DIVIDE = 'divide-white/10 orange:divide-[#101828]/15 light:divide-gray-200';

/** compact (Home, Brex Dec 14): only the three "good fit" bullets plus a link to the full list on Our Model. */
export function FitColumns({ compact = false }: { compact?: boolean } = {}) {
  const fit = [
    'You are an established brand: typically $1M+ a year in sales',
    'You sell through retail or distributor channels and want a partner to operate your marketplaces',
    'You want Epic to purchase your inventory and take responsibility for marketplace advertising, selling fees and fulfillment',
  ];
  const notFit = [
    'You want to keep every operation in-house',
    'You want an agency on a retainer',
    'You’re a reseller, not the brand owner',
  ];
  if (compact) {
    return (
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute -left-10 -top-8 h-56 w-2/3 rounded-full bg-[var(--pop)] opacity-[0.06] blur-3xl" />
        <div className={`relative py-7 border-y ${FIT_HAIR}`}>
          <h3 className={`flex items-center gap-3 text-lg font-semibold mb-5 ${HEAD}`}>
            <span aria-hidden="true" className="h-5 w-1 rounded-full bg-[var(--pop)]" />A good fit if
          </h3>
          <ul className={`divide-y ${FIT_DIVIDE}`}>
            {fit.map((t) => (
              <li key={t} className={`flex gap-3 py-3.5 first:pt-0 ${BODY}`}>
                <Check className={`w-5 h-5 shrink-0 mt-0.5 ${ACCENT}`} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5">
          <Link href="/our-model#who-its-for" className={`text-sm font-semibold underline-offset-4 hover:underline ${HEAD}`}>
            See who we&apos;re a fit for &rarr;
          </Link>
        </p>
      </div>
    );
  }
  return (
    <div className="relative">
      {/* Open layout (Nov 19): two columns split by a hairline, a faint lime light behind the "good fit" side. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-10 -top-8 h-56 w-2/3 rounded-full bg-[var(--pop)] opacity-[0.06] blur-3xl" />
      <div className={`relative grid md:grid-cols-2 border-y ${FIT_HAIR}`}>
        <div className={`py-7 md:pr-10 md:border-r ${FIT_HAIR}`}>
          <h3 className={`flex items-center gap-3 text-lg font-semibold mb-5 ${HEAD}`}>
            <span aria-hidden="true" className="h-5 w-1 rounded-full bg-[var(--pop)]" />A good fit if
          </h3>
          <ul className={`divide-y ${FIT_DIVIDE}`}>
            {fit.map((t) => (
              <li key={t} className={`flex gap-3 py-3.5 first:pt-0 ${BODY}`}>
                <Check className={`w-5 h-5 shrink-0 mt-0.5 ${ACCENT}`} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className={`py-7 md:pl-10 border-t md:border-t-0 ${FIT_HAIR}`}>
          <h3 className={`flex items-center gap-3 text-lg font-semibold mb-5 ${HEAD}`}>
            <span aria-hidden="true" className="h-5 w-1 rounded-full bg-white/25" />Probably not a fit if
          </h3>
          <ul className={`divide-y ${FIT_DIVIDE}`}>
            {notFit.map((t) => (
              <li key={t} className={`flex gap-3 py-3.5 first:pt-0 ${BODY}`}>
                <X className={`w-5 h-5 shrink-0 mt-0.5 ${MUTED}`} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className={`mt-5 text-sm ${MUTED}`}>
        Smaller or emerging brand? We evaluate opportunities individually based on product demand, marketplace potential
        and the investment required.
      </p>
    </div>
  );
}

/**
 * Short answers to what a brand owner asks first; the full list lives on /faq. Answers trimmed from the FAQ page.
 * learnMore (optional): an existing Knowledge Base slug; its link shows only if that article was published when the
 * page was built (the homepage is static, so a newly published article's link appears with the next deployment).
 */
export const HOME_FAQ: { q: string; a: string; learnMore?: string }[] = [
  {
    q: 'What is an Amazon trade partner?',
    a: 'A company a brand works with to sell on Amazon. Epic is an Amazon wholesale trade partner and authorized reseller: we buy your inventory, sell it as a 3P seller and pay the ads, fees and fulfillment on the stock we own. You keep your brand.',
    learnMore: 'what-is-an-amazon-trade-partner',
  },
  {
    q: 'Will Epic buy my inventory?',
    a: 'Yes. We buy it at a negotiated wholesale price, pay on agreed terms, and own it from then on.',
    learnMore: 'how-our-model-works',
  },
  {
    q: 'Do you charge retainers or fees?',
    a: 'Not under our standard wholesale model: no retainers or monthly fees. We earn our margin by selling your inventory at retail, and we pay for the advertising, marketplace fees and fulfillment.',
    learnMore: 'why-epic-isnt-an-agency',
  },
  {
    q: 'Do we keep our Brand Registry, listings and reviews?',
    a: 'Yes. You keep your Brand Registry and authorize Epic as a reseller. Epic generally sells on your existing product pages, so their reviews stay with those listings, subject to each marketplace\'s policies.',
    learnMore: 'how-our-model-works',
  },
  {
    q: 'Which marketplaces do you run?',
    a: 'Amazon is our main marketplace: we have been building partnerships on Amazon since 2015. We sell in 43 countries on Amazon, Walmart, Target, Kohl\'s, TikTok Shop and Facebook Marketplace, and on the leading marketplaces in each region, such as Mercado Libre in Latin America, Rakuten in Japan, Coupang in South Korea, Shopee and Lazada in Southeast Asia, and JD and Tmall in China.',
  },
  {
    q: 'Do you sell 1P or 3P on Amazon?',
    a: '3P. We purchase your inventory at negotiated wholesale prices and sell it on Amazon as the third-party seller; where applicable, we price our own offers at or above your MAP. In 1P, Amazon buys your stock and sets the price. If you sell 1P to Amazon today, we can help you move to 3P.',
    learnMore: 'amazon-1p-vs-3p',
  },
  {
    q: 'How does Epic make money?',
    a: 'Epic earns its margin by purchasing inventory at negotiated wholesale prices and reselling those products through authorized marketplaces. Under our standard wholesale partnership, Epic funds its advertising, marketplace selling fees and fulfillment rather than charging the brand a recurring agency retainer.',
    learnMore: 'why-epic-isnt-an-agency',
  },
  {
    q: 'How does Epic handle unauthorized sellers?',
    a: 'Epic monitors unauthorized offers, investigates suspected violations and coordinates documentation and appropriate reporting with the brand. Our typical clearing timeframe is 8–20 weeks, although actual outcomes depend on the evidence, seller circumstances and marketplace policies.',
    learnMore: 'unauthorized-seller-monitoring-workflow',
  },
];

/** links: Learn more links worked out on the server (faqLearnMore), keyed by slug; only published articles appear. */
export function HomeFaq({ links = {} }: { links?: Record<string, FaqLink> }) {
  return (
    <div>
      <div className={`divide-y rounded-2xl border ${RULE} [&>details]:border-inherit`}>
        {HOME_FAQ.map((f) => (
          <details key={f.q} className="group px-5 sm:px-6">
            <summary className={`group/row flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-semibold [&::-webkit-details-marker]:hidden ${HEAD}`}>
              <h3 className="text-base sm:text-lg">{f.q}</h3>
              <span aria-hidden="true" className={`text-2xl leading-none transition-transform duration-300 motion-reduce:transition-none group-open:rotate-[135deg] group-hover/row:rotate-[135deg] ${ACCENT}`}>+</span>
            </summary>
            <p className={`pb-5 -mt-1 max-w-3xl leading-relaxed ${BODY}`}>{f.a}</p>
            {f.learnMore && links[f.learnMore] && (
              <p className="-mt-2 pb-5">
                <Link href={links[f.learnMore].href} className={`text-sm font-semibold ${ACCENT}`}>
                  Learn more: {links[f.learnMore].title} →
                </Link>
              </p>
            )}
          </details>
        ))}
      </div>
      <Link href="/faq" className={`inline-block mt-5 text-sm font-semibold ${ACCENT}`}>
        All questions →
      </Link>
    </div>
  );
}
