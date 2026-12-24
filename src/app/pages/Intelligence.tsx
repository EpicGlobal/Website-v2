'use client';

import { useRef } from 'react';
import Link from 'next/link';
import {
  Activity, ArrowDown, ArrowRight, Check, ClipboardCheck, Eye, FileSearch, KeyRound, LayoutGrid, LineChart, RefreshCw, Send, Shield,
  TrendingUp, UserRound, Users, Zap,
  type LucideIcon,
} from 'lucide-react';
import { MarkTable } from '@/app/components/home/SkimSections';
import { CARD, ICON_TILE } from '@/app/components/home/homeStyles';
import { StructuredData, getWebPageSchema } from '@/app/components/StructuredData';
import { CtaButton } from '@/app/components/CtaButton';
import { QuickAnswers } from '@/app/components/QuickAnswers';
import { useScrollStory, type StoryExtra } from '@/app/components/story/useScrollStory';
import { ChapterMarker as KitChapterMarker, ChapterRail } from '@/app/components/story/StoryKit';
import { ACCENT, BODY, CARD_HOVER, CHAPTER, H1, H2, H3, HEAD, INNER, LEAD, MUTED, PAGE_BG, QUIET_BUTTON } from '@/app/components/story/tokens';
import '@/app/components/story/story.css';
import { siteConfig } from '@/site/site-config';

/*
 * AI Intelligence page, redesigned Nov 6 (Brex), now six chapters: the claim beside a "what the system does" panel
 * (laid out like the homepage and Our Model heroes), the gap brands face (2x2 cards), how the system works (signals in,
 * Epic's three systems, actions out; the one lit moment), what you see (brand protection steps and reports), the Epic advantage (manual management vs integrated execution), and
 * the next step, which carries the old point-of-view line. Plain claims only, no hype, no made-up numbers.
 */

const CHAPTERS = [
  { id: 'intelligence-layer', label: 'The Epic intelligence layer' },
  { id: 'the-gap', label: 'The gap' },
  { id: 'how-it-works', label: 'How the system works' },
  { id: 'what-you-see', label: 'What you see' },
  { id: 'the-shift', label: 'The Epic Advantage' },
  { id: 'next', label: 'Next step' },
] as const;

function ChapterMarker({ n }: { n: number }) {
  return <KitChapterMarker n={n} label={CHAPTERS[n - 1].label} />;
}

/** Hero panel: the kinds of tasks the systems run (an illustration, no figures). The first one is lit. */
const SYSTEM_TASKS: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Zap, title: 'Price checked on Amazon', detail: 'Our price at or above your MAP, where applicable' },
  { icon: Shield, title: 'Suspected issue flagged', detail: 'Evidence reviewed' },
  { icon: TrendingUp, title: 'Demand shift spotted', detail: 'Stock planned to where it sells' },
  { icon: LayoutGrid, title: 'Listing update approved', detail: 'Coordinated across supported marketplaces' },
];

const GAP_HAIR = 'border-white/10 orange:border-[#101828]/15 light:border-gray-200';

const gap: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: LayoutGrid, title: 'Every marketplace works differently', description: 'Listings, ads, inventory and rules differ on each one.' },
  { icon: RefreshCw, title: 'Prices and sellers change daily', description: 'Competitors reprice and unauthorized sellers appear faster than weekly meetings can react.' },
  { icon: LineChart, title: 'Marketplace data is fragmented', description: 'One view across marketplaces and countries needs data engineering, not spreadsheets.' },
  { icon: Users, title: "Software alone isn't enough", description: 'Most software needs people to run it. Epic runs the system for you.' },
];

/** The three systems, one plain line each: what the software does, not how impressive it is. */
const intelligencePillars = [
  { icon: TrendingUp, title: 'Demand forecasting', description: 'Forecasts demand by marketplace and region, so stock sits where it sells.' },
  { icon: Zap, title: 'Pricing, listings and ads', description: 'Adjusts prices, listings and ad spend across marketplaces as conditions change.' },
  { icon: Shield, title: 'Brand protection', description: 'Spots unauthorized sellers, below-MAP offers and hijacked listings early, so we can flag them to the brand fast.' },
];

const SIGNALS = ['Prices and Buy Box', 'Sales and demand', 'New sellers', 'Ads and rankings'];
const ACTIONS = ['Reprice at or above MAP', 'Move stock', 'Adjust ads', 'Review and report violations'];

/** Two operating approaches, not yes/no capabilities (Nov 20): Epic gets the check, the other column is plain text. */
const SHIFT = [
  { q: 'Channel management', epic: 'Coordinated marketplace updates', old: 'Separate workflows by platform' },
  { q: 'Pricing', epic: 'Ongoing price monitoring', old: 'Periodic or disconnected reviews' },
  { q: 'Brand protection', epic: 'Continuous offer monitoring', old: 'Separate monitoring and follow-up' },
  { q: 'Inventory', epic: 'Demand-informed planning', old: 'Historical or manual planning' },
];

/**
 * Dec 22 2026: Google filed this page as a duplicate of the homepage, so it now says in detail what only this page covers:
 * how brand protection runs and what each report contains. Every line restates an approved /faq answer.
 * Same day (Brex: too wordy): one short line per step on a track, and the reports as cards with chips.
 */
const PROTECTION_STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: KeyRound, title: 'Authorize', body: 'You approve Epic in your Brand Registry and keep ownership.' },
  { icon: Eye, title: 'Monitor', body: 'We watch sellers, prices, the Buy Box and your catalog.' },
  { icon: FileSearch, title: 'Document', body: 'Evidence is saved before anything is reported.' },
  { icon: Send, title: 'Report', body: 'Eligible violations go through your Brand Registry.' },
  { icon: ClipboardCheck, title: 'Update you', body: 'You see every enforcement action, by marketplace.' },
];

const REPORTING: { when: string; title: string; covers: string[]; art: 'bars' | 'line' | 'plan' }[] = [
  { when: 'Shared', title: 'Epic Insights dashboard', covers: ['Sales', 'Advertising', 'Inventory', 'By SKU'], art: 'bars' },
  { when: 'Monthly', title: 'Performance report', covers: ['Sales', 'Rank', 'Advertising', 'Subscribe & Save', 'Inventory'], art: 'line' },
  { when: 'Quarterly', title: 'Business review', covers: ['Results', 'Next steps', 'Your team + ours'], art: 'plan' },
];

/** Small decorative drawings for the report cards: shapes only, no figures, hidden from screen readers. */
function ReportArt({ kind }: { kind: 'bars' | 'line' | 'plan' }) {
  return (
    <svg viewBox="0 0 240 84" aria-hidden="true" className={`h-24 w-full ${HEAD}`} fill="none">
      {[20, 48, 76].map((y) => <line key={y} x1="0" x2="240" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.1" />)}
      {kind === 'bars' && [30, 42, 36, 52, 46, 64].map((h, i) => (
        <rect key={i} x={12 + i * 38} y={76 - h} width="24" height={h} rx="4" fill={i === 5 ? 'var(--pop)' : 'currentColor'} fillOpacity={i === 5 ? 1 : 0.18} />
      ))}
      {kind === 'line' && (
        <>
          <path d="M6 66 C40 60 52 44 82 48 S130 40 152 30 S204 24 232 12 V76 H6 Z" fill="var(--pop)" fillOpacity="0.12" />
          <path d="M6 66 C40 60 52 44 82 48 S130 40 152 30 S204 24 232 12" stroke="var(--pop)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="232" cy="12" r="5" fill="var(--pop)" />
        </>
      )}
      {kind === 'plan' && [18, 42, 66].map((y, i) => (
        <g key={y}>
          <circle cx="16" cy={y} r="8" fill={i < 2 ? 'var(--pop)' : 'none'} stroke={i < 2 ? 'var(--pop)' : 'currentColor'} strokeOpacity={i < 2 ? 1 : 0.4} strokeWidth="2" />
          {i < 2 ? <path d={`M12 ${y} l3 3 l5 -6`} stroke="var(--on-pop)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /> : null}
          <rect x="36" y={y - 5} width={[170, 130, 150][i]} height="10" rx="5" fill="currentColor" fillOpacity="0.18" />
        </g>
      ))}
    </svg>
  );
}

const CHIP = `${CARD} flex items-center gap-3 px-4 py-3 text-sm ${BODY}`;

function FlowColumn({ title, items, icon: Icon, step }: { title: string; items: string[]; icon: LucideIcon; step: 'in' | 'out' }) {
  return (
    <div>
      <h3 className={`text-xs font-bold uppercase tracking-[0.16em] mb-3 ${MUTED}`}>{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} data-flow={step} className={CHIP}>
            <Icon aria-hidden="true" className={`w-4 h-4 shrink-0 ${MUTED}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FlowArrow() {
  return (
    <div aria-hidden="true" data-flow="arrow" className={`flex justify-center ${MUTED}`}>
      <ArrowDown className="w-5 h-5 lg:hidden" />
      <ArrowRight className="w-5 h-5 hidden lg:block" />
    </div>
  );
}

/**
 * One beat for this page (desktop only, via useScrollStory): when "How it works" scrolls into view, the flow lights
 * up once in order (signals, then Epic's three systems, then actions) in about 1.5 seconds. Dec 3 2026 (Jorgen): no
 * pin any more; holding the page here read as the end of the site. Everything is fully visible in the HTML and on
 * phones; GSAP only starts from a dimmed state after it loads.
 */
const intelBeats: StoryExtra = (gsap, _ScrollTrigger, root) => {
  const flow = root.querySelector<HTMLElement>('[data-story="flow"]');
  if (!flow) return;
  const q = (sel: string) => Array.from(flow.querySelectorAll<HTMLElement>(sel));
  const [toCore, toActions] = q('[data-flow="arrow"]');
  gsap
    .timeline({
      defaults: { ease: 'power1.out' },
      scrollTrigger: { trigger: flow, start: 'top 75%', once: true },
    })
    .from(q('[data-flow="in"]'), { opacity: 0.7, x: -24, duration: 0.35, stagger: 0.08 })
    .from(toCore, { opacity: 0, x: -10, duration: 0.2 })
    .from(q('[data-flow="core"]'), { opacity: 0.7, scale: 0.95, duration: 0.4 })
    .from(toActions, { opacity: 0, x: -10, duration: 0.2 })
    .from(q('[data-flow="out"]'), { opacity: 0.7, x: -24, duration: 0.35, stagger: 0.08 });
};

export function Intelligence() {
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollStory(rootRef, intelBeats);

  return (
    <div ref={rootRef} className={PAGE_BG}>
      <StructuredData data={getWebPageSchema({
        name: 'The Epic Intelligence Layer',
        url: `${siteConfig.url}/intelligence`,
        description: "Epic Global Inc. runs brands' marketplace operations, Amazon first, with its own software for demand forecasting, pricing, inventory placement and brand protection.",
        mainEntity: {
          '@type': 'Thing',
          name: 'Epic Intelligence Layer',
          description: 'Software Epic Global Inc. runs for demand forecasting, pricing, listings, ads and brand protection across Amazon, Walmart and international marketplaces.',
        },
      })} />

      <ChapterRail chapters={CHAPTERS} label="Intelligence page chapters" />

      {/* 01 The claim, answer first, beside an illustration of what the system does day to day. */}
      <section id="intelligence-layer" data-chapter className="scroll-mt-20 pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className={INNER}>
          <ChapterMarker n={1} />
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-14 lg:items-center">
            <div>
              {/* Dec 18 2026 (Brex): the H1 matches the page title; the old headline stays as the line under it. */}
              <h1 className={`${H1} mb-4`}>Amazon Brand Protection and Analytics</h1>
              <p className="mb-8 text-xl font-semibold text-[var(--pop)]">Marketplace intelligence. Real-world execution.</p>
              <p className={LEAD}>
                Epic combines marketplace data, proprietary systems and experienced teams to optimize advertising, inventory, pricing and brand protection across Amazon and global marketplaces.
              </p>
            </div>
            <figure className={`${CARD} p-5 sm:p-6`}>
              <div className="flex items-center justify-between gap-4 mb-2">
                <p className={`font-semibold ${HEAD}`}>What the system does</p>
                <p className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] ${ACCENT}`}>
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-current shadow-[0_0_10px_currentColor]" />
                  Runs daily
                </p>
              </div>
              <ul>
                {SYSTEM_TASKS.map(({ icon: Icon, title, detail }, i) => (
                  <li key={title} className="flex items-start gap-3 py-3 border-t border-current/10">
                    <span
                      aria-hidden="true"
                      className={`${ICON_TILE} !w-9 !h-9 !rounded-lg shrink-0 ${i === 0 ? '!bg-[var(--pop)] !text-[var(--on-pop)]' : ''}`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span>
                      <span className={`block font-semibold text-[15px] ${HEAD}`}>{title}</span>
                      <span className={`block text-sm mt-0.5 ${MUTED}`}>{detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <figcaption className={`text-xs mt-2 ${MUTED}`}>Daily marketplace monitoring and execution.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 02 The gap: four pressures as editorial points. */}
      <section id="the-gap" data-chapter className={CHAPTER}>
        <div className={INNER}>
          <ChapterMarker n={2} />
          <h2 className={`${H2} mb-8`}>Why brands can&apos;t keep up</h2>
          {/* Editorial points (Nov 19): hairline with a short lime lead-in, number + icon, heading, line. */}
          <ol data-story="rise" className="grid sm:grid-cols-2 gap-x-12 gap-y-9">
            {gap.map(({ icon: Icon, title, description }, i) => (
              <li key={title} className={`relative border-t pt-5 ${GAP_HAIR}`}>
                <span aria-hidden="true" className="absolute -top-px left-0 h-0.5 w-10 bg-[var(--pop)]" />
                <span className="flex items-center gap-3 mb-3">
                  <span aria-hidden="true" className={`text-xs font-semibold tabular-nums tracking-[0.16em] ${ACCENT}`}>{String(i + 1).padStart(2, '0')}</span>
                  <Icon aria-hidden="true" className={`w-[18px] h-[18px] ${MUTED}`} />
                </span>
                <h3 className={`${H3} mb-2`}>{title}</h3>
                <p className={`leading-relaxed ${BODY}`}>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 How the system works: signals in, Epic's three systems (the lit card), actions out; people on the big calls. */}
      <section id="how-it-works" data-chapter className={CHAPTER}>
        <div className={INNER}>
          <ChapterMarker n={3} />
          <h2 className={`${H2} mb-4`}>Signals in, decisions out</h2>
          <p className={`text-lg leading-relaxed max-w-2xl mb-10 ${BODY}`}>
            Marketplace signals inform Epic&apos;s decisions. Approved changes become marketplace actions.
          </p>
          <div data-story="flow" className="grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_auto_minmax(0,1.6fr)_auto_minmax(0,0.8fr)] lg:items-center">
            <FlowColumn title="Marketplace signals" items={SIGNALS} icon={Activity} step="in" />
            <FlowArrow />
            <div data-flow="core" className={`${CARD} p-6 ring-2 ring-[var(--pop)] shadow-[0_30px_60px_-30px_var(--pop)]`}>
              <h3 className={`text-xs font-bold uppercase tracking-[0.16em] mb-2 ${ACCENT}`}>Epic&apos;s three systems</h3>
              <ul>
                {intelligencePillars.map(({ icon: Icon, title, description }) => (
                  <li key={title} className="flex items-start gap-4 py-4 border-t border-current/10 first:border-t-0">
                    <span aria-hidden="true" className={`${ICON_TILE} shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <span>
                      <span className={`block text-lg font-semibold ${HEAD}`}>{title}</span>
                      <span className={`block mt-1 leading-relaxed ${BODY}`}>{description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <FlowArrow />
            <FlowColumn title="Actions" items={ACTIONS} icon={Check} step="out" />
          </div>
          <p className={`mt-5 flex items-start gap-3 rounded-2xl border border-dashed border-current/20 px-5 py-4 ${BODY}`}>
            <UserRound aria-hidden="true" className={`w-5 h-5 shrink-0 mt-0.5 ${ACCENT}`} />
            <span>
              <strong className={`font-semibold ${HEAD}`}>Artificial intelligence</strong> helps us analyze data, improve ads and run reports. Epic&apos;s team makes the decisions.
            </span>
          </p>
        </div>
      </section>

      {/* 04 What you see: brand protection step by step, and what each report covers. */}
      <section id="what-you-see" data-chapter className={CHAPTER}>
        <div className={INNER}>
          <ChapterMarker n={4} />
          <h2 className={`${H2} mb-10`}>How Epic runs Amazon brand protection</h2>
          {/* The track: a line through five icons, sideways on wide screens and down the left on phones. */}
          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
            <span aria-hidden="true" className="absolute left-7 top-4 bottom-10 w-px bg-current opacity-20 lg:left-0 lg:right-[16%] lg:top-7 lg:bottom-auto lg:h-px lg:w-auto" />
            {PROTECTION_STEPS.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="relative flex gap-5 lg:block">
                <span
                  aria-hidden="true"
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${i === 0 ? 'bg-[var(--pop)] text-[var(--on-pop)]' : 'border border-white/20 bg-slate-900 text-white orange:border-[#101828]/20 orange:bg-white orange:text-[#101828] light:border-gray-300 light:bg-white light:text-gray-900 soft-dark:border-gray-300 soft-dark:bg-white soft-dark:text-gray-900 leaf:border-gray-300 leaf:bg-white leaf:text-gray-900 water:border-gray-300 water:bg-white water:text-gray-900'}`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <div className="lg:mt-5">
                  <h3 className={`${H3} mb-1.5`}>{title}</h3>
                  <p className={`text-[15px] leading-relaxed ${BODY}`}>{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={`mt-8 text-sm ${MUTED}`}>Amazon doesn&apos;t enforce MAP, and no one can guarantee a seller will be removed.</p>

          <h2 className={`${H2} mt-20 mb-8`}>The analytics you get</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {REPORTING.map(({ when, title, covers, art }) => (
              <li key={title} className={`${CARD} flex flex-col p-6`}>
                <ReportArt kind={art} />
                <p className={`mt-6 text-xs font-bold uppercase tracking-[0.16em] ${ACCENT}`}>{when}</p>
                <h3 className={`${H3} mt-1 mb-4`}>{title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {covers.map((item) => (
                    <li key={item} className={`rounded-full border border-current/20 px-3 py-1 text-sm ${BODY}`}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 Manual management against integrated execution, row by row. */}
      <section id="the-shift" data-chapter className={CHAPTER}>
        <div className={INNER}>
          <ChapterMarker n={5} />
          <h2 className={`${H2} mb-8`}>From Manual Management to Integrated Execution</h2>
          <div data-story="rise">
            <MarkTable
              columns={['Epic', 'Fragmented approach']}
              rowLabel="Capability"
              rows={SHIFT.map((r) => ({ q: r.q, cells: [{ ok: true, text: r.epic }, { ok: 'plain', text: r.old }] }))}
            />
          </div>
        </div>
      </section>

      {/* 06 Next step: the point-of-view line becomes the closing headline. */}
      <section id="next" data-chapter className="scroll-mt-20 pt-16 pb-24 px-4 sm:px-6 lg:px-8">
        <div data-story="fade-up" className={INNER}>
          <ChapterMarker n={6} />
          <QuickAnswers
            id="intelligence-answers"
            previews={{
              'How do you handle brand protection, MAP and unauthorized sellers?':
                'Epic monitors offers, maintains its own pricing strategy and pursues eligible marketplace enforcement.',
              'What kind of reporting and visibility do we get?':
                'Partners receive a shared performance dashboard, monthly reports and quarterly business reviews.',
              'Who runs and pays for advertising?': 'Epic manages and funds marketplace advertising for the inventory it purchases.',
            }}
            questions={[
              'How do you handle brand protection, MAP and unauthorized sellers?',
              'What kind of reporting and visibility do we get?',
              'Who runs and pays for advertising?',
            ]}
          />
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className={`${H2} mb-4`}>You don&apos;t build the system. Epic runs it for you.</h2>
              <p className={`text-lg leading-relaxed ${BODY}`}>
                Epic purchases your inventory and manages marketplace operations through its people, systems and data.
                {" Let's map what that looks like for your brand."}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <CtaButton variant="primary" size="lg" location="Intelligence Page CTA" />
              <Link href="/case-studies" className={QUIET_BUTTON}>
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
