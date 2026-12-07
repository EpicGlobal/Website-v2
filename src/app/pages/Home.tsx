'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ShoppingCart, Store, Megaphone, ShieldCheck, ArrowRight } from 'lucide-react';
import { Globe } from '@/app/components/Globe';
import { type MarqueeBrand } from '@/app/components/TrustLogosMarquee';
import { BrandsProof } from '@/app/components/home/BrandsProof';
import { TrustLogosMarquee } from '@/app/components/TrustLogosMarquee';
import { ScrollHighlightSteps, WordReveal } from '@/app/components/scroll/ScrollEffects';
import { CompareTable, FitColumns, HomeFaq, HOME_FAQ } from '@/app/components/home/SkimSections';
import type { FaqLink } from '@/app/data/faqs';
import { ParticlesBackground } from '@/app/components/ParticlesBackground';
import { StructuredData, founderSchema, getFAQPageSchema, getWebPageSchema, organizationSchema, serviceSchemas, websiteSchema } from '@/app/components/StructuredData';
import { CtaButton } from '@/app/components/CtaButton';
import { DeferredMount } from '@/app/components/DeferredMount';
import { useScrollStory, type StoryExtra } from '@/app/components/story/useScrollStory';
import { ChapterMarker as KitChapterMarker, ChapterRail } from '@/app/components/story/StoryKit';
import { ACCENT, BODY, CHAPTER, H2, H3, HEAD, LEAD, MUTED, PAGE_BG, POP_BUTTON, QUIET_BUTTON, RULE } from '@/app/components/story/tokens';
import '@/app/components/story/story.css';

/** Homepage width: every chapter matches How it works (max-w-7xl), Brex Nov 16. */
const HOME_INNER = 'max-w-7xl mx-auto';
import { CARD, CARD_LINK, ICON_TILE_LG } from '@/app/components/home/homeStyles';
import { useAnalytics } from '@/hooks/useAnalytics';
import { siteConfig } from '@/site/site-config';
import activationLogo from '@/assets/11ff501713732b442477ea6dc6d2ee5695107009.png';
import ageLOCLogo from '@/assets/5cef0eca7ed4e33201516cb198f51116d8fc8260.png';
import ap24Logo from '@/assets/e0b5aa7b1a7ae0ea4d602bfa40a1f28c69508679.png';
import ambrGroupLogo from '@/assets/9d7ed059f58ee9d2d6939faeeaab4f60c3c7ee67.png';
import bonaBotanicaLogo from '@/assets/0c3cf0d40d92c09708e347151b005f3e5596072d.png';
import buckedUpLogo from '@/assets/43335a8bbd39ae86c6992eb00ce2751179d44ceb.png';
import beautyFocusLogo from '@/assets/16be2a2697022ec318fc5dffab604ec08c6ea110.png';
import botalabLogo from '@/assets/22e8e47e93878bd055f3f0784ad51324a14e2e86.png';
import epochLogo from '@/assets/1a51400c847b43ceb652f7b37844917910e49662.png';
import doctorsBestLogo from '@/assets/986dd0a0a85aa440a5b4d8924b7bdef2acd069ce.png';
import gentlemenRepublicLogo from '@/assets/41f6e55df1fa2c29fdc640f9ef5481334f819ad5.png';
import incelldermLogo from '@/assets/d7d83b3aba9e9324d0971b91c01187787a9373d2.png';
import lifeningLogo from '@/assets/7050cfcd254a8e6b35a5e7eae127ccf0431d032f.png';
import healthyHomeLogo from '@/assets/c0c4994bde7fe0a435eabb1839c2db5ae0216b51.png';
import heroineMakeLogo from '@/assets/ba0e3491f303ef8e07257a25c46835bd5dba4666.png';
import kLogo from '@/assets/89a47228c49eea9be03629d307026d29fb10245d.png';
import kingsLogo from '@/assets/ddb35a678bf18d6c48db81488df2c1a687976f18.png';
import makeWellnessLogo from '@/assets/0fd1df88bd92404824795387f70ccee691cd1b04.png';
import novexBiotechLogo from '@/assets/4fd949eb8c616f3359384cec575169ba872f082a.png';
import muscleMooseLogo from '@/assets/911cd3b70129bc626e8a2e32e49c28ce2d0780a8.png';
import neumiLogo from '@/assets/80f32a538c28c693808c45eac479be8b6e62adc9.png';
import mixhersLogo from '@/assets/81018778351755f2626aa9ec670f8c62da761311.png';
import livePureLogo from '@/assets/eef3afdcff3f4eee2911c341c057822192f87ebe.png';
import nowLogo from '@/assets/b4b898dbe9fdbd902dfe9ec3cb4013399a7a6fcb.png';
import phoneSoapLogo from '@/assets/926eb7b011c9ced870fb1fa1a10dc4e82df9fa85.png';
import radiansomeLogo from '@/assets/952b70825f76279daf633b749f52f1eeb7305689.png';
import perfectPressLogo from '@/assets/012ff1bc223010a71f1ed759ebf1618f606042a4.png';
import plexusLogo from '@/assets/56a41e768ec1c8cf98a6c6962f504e0a3e5dba67.png';
import pureFuelLogo from '@/assets/d67ca1954efd70528ba0a525762f054428302858.png';
import pharmanexLogo from '@/assets/21fb64a9aee9200a3ba0b9e6615bba9e7b4d4c5a.png';
import nutricientialsLogo from '@/assets/6210ed77610d27a5f3abdd2bbc3872b72b4a11df.png';
import organoLogo from '@/assets/e1a2b5126b39c8bafb6e331307cdb83cf21fe64e.png';
import nuSkinLogo from '@/assets/5f1a49c0a0b32f372b4ee6beb26a48631d147029.png';
import seroVitalLogo from '@/assets/1f4eed43c7961e335dc19e64a0f05334073cd6e2.png';
import suteraLogo from '@/assets/967c8426adebcc2a86cafe0b4d49f813b966b007.png';
import tranontLogo from '@/assets/3efbc93baa925523f1affbf3643d8d528af7d0d7.png';
import thinkSmarterProductsLogo from '@/assets/b1e2ea523335f184b5f55c9775f5ada284f6b125.png';
import relacoreLogo from '@/assets/960c114fb5ef207b865b392e3414a92fa2a538e7.png';
import rfLogo from '@/assets/7df4db1a84b40fbea8116e0deab0bac19dd891bf.png';
import youngLivingLogo from '@/assets/Young-Living-logo.png';
import youniqueLogo from '@/assets/7762de3ef51cb8cc05069238ad5ebc05c432ec99.png';
import zantrexLogo from '@/assets/a02203de0f65132ee8277243eb83905610259bc6.png';
import juicePlusLogo from '@/assets/juice-plus-logo.png';
import coolCaratsLogo from '@/assets/cool-carats-logo.png';
import hurdleLogo from '@/assets/hurdle-logo.png';
import modernColorLogo from '@/assets/modern-color-logo.png';
import pupfordLogo from '@/assets/pupford-logo.png';
import cronkLogo from '@/assets/cronk-logo.png';
import cardioMiracleLogo from '@/assets/cardio-miracle-logo.png';
import crunchyCubLogo from '@/assets/crunchy-cub-logo.png';
import eppingerLogo from '@/assets/eppinger-logo.png';
import rapidLashLogo from '@/assets/rapid-lash-logo.png';
import udrippinLogo from '@/assets/udrippin-logo.png';
import mettWellnessLogo from '@/assets/mett-wellness-logo.svg';
import tidalLogo from '@/assets/tidal-logo.svg';

/*
 * Homepage, skim first (Brex, Nov 5; order updated Nov 17: hero, how it works, at a glance, results, compare, fit, questions): hero ("We Buy It. You Profit.") -> brand logos -> 4 numbers -> Buy-Sell-Advertise-Protect
 * -> results -> Epic vs agency vs aggregator -> who we're a fit for -> 5 questions. Company facts moved to
 * About and the 8 capabilities to Our Model.
 * Each chapter opens with a numbered marker and the chapter rail (wide screens) shows where you are. The model
 * cards light up on hover (Dec 3: the scroll pin read as the end of the page). Phones get the same text as a calm static page.
 */

const CHAPTERS = [
  { id: 'wholesale-trade-partner', label: 'Wholesale trade partner' },
  { id: 'model', label: 'How it works' },
  { id: 'brands', label: 'At a glance' },
  { id: 'case-studies', label: 'Results' },
  { id: 'compare', label: 'Epic vs. other marketplace models' },
  { id: 'fit', label: "Who we're a fit for" },
  { id: 'faq', label: 'Questions' },
  { id: 'next-step', label: 'Next step' },
] as const;

type ChapterId = (typeof CHAPTERS)[number]['id'];

/** The final call-to-action chapter only exists while booking a call is switched on. */
const VISIBLE_CHAPTERS = CHAPTERS.filter((c) => c.id !== 'next-step' || siteConfig.bookACallEnabled);

function ChapterMarker({ id, accent }: { id: ChapterId; accent?: string }) {
  const n = VISIBLE_CHAPTERS.findIndex((c) => c.id === id) + 1;
  return <KitChapterMarker n={n} label={CHAPTERS.find((c) => c.id === id)!.label} accent={accent} />;
}

/** Homepage's one-off beat: the hero dims and lifts away as the brands chapter rises over it (no pin). */
const homeBeats: StoryExtra = (gsap, _ScrollTrigger, root) => {
  const hero = root.querySelector<HTMLElement>('#wholesale-trade-partner');
  const heroInner = root.querySelector<HTMLElement>('[data-story="hero-inner"]');
  if (!hero || !heroInner) return;
  gsap.to(heroInner, {
    opacity: 0.25, y: -40, scale: 0.97, transformOrigin: 'left top', ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 15%', scrub: 0.6 },
  });
};

export function Home({ faqLinks = {} }: { faqLinks?: Record<string, FaqLink> }) {
  const { trackClick } = useAnalytics();
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollStory(rootRef, homeBeats);

  const brands: MarqueeBrand[] = [
    // Tier 1: brands most buyers recognize (Nu Skin through Bucked Up fill the first screen)
    { name: 'Nu Skin', logo: nuSkinLogo, tone: 'deep' },
    { name: 'Young Living', logo: youngLivingLogo, tone: 'pale' },
    { name: 'NOW Foods', logo: nowLogo, tone: 'deep' },
    { name: 'Rodan + Fields', logo: rfLogo, tone: 'pale' },
    { name: 'Bucked Up', logo: buckedUpLogo, tone: 'pale' },
    { name: 'Younique', logo: youniqueLogo, tone: 'dark' },
    { name: 'Plexus', logo: plexusLogo },
    { name: 'Mixhers', logo: mixhersLogo },
    { name: 'PhoneSoap', logo: phoneSoapLogo },
    { name: "Doctor's Best", logo: doctorsBestLogo, tone: 'pale' },
    { name: 'Juice Plus+', logo: juicePlusLogo },
    { name: 'SeroVital', logo: seroVitalLogo, tone: 'dark' },
    { name: 'Sutera', logo: suteraLogo, tone: 'dark' },
    { name: 'Pupford', logo: pupfordLogo },
    { name: 'Gentlemen Republic', logo: gentlemenRepublicLogo, tone: 'dark' },
    // Tier 2: more established brands
    { name: 'LivePure', logo: livePureLogo, tone: 'dark' },
    { name: 'Radiansome', logo: radiansomeLogo, tone: 'dark' },
    { name: 'Perfect Press', logo: perfectPressLogo, tone: 'dark' },
    { name: 'Neumi', logo: neumiLogo, tone: 'dark' },
    { name: 'Make Wellness', logo: makeWellnessLogo, tone: 'light' },
    { name: 'Think Smarter Products', logo: thinkSmarterProductsLogo, tone: 'deep' },
    { name: 'RapidLash', logo: rapidLashLogo, tone: 'dark' },
    { name: 'Tranont', logo: tranontLogo, tone: 'dark' },
    { name: 'Organo', logo: organoLogo, tone: 'deep' },
    { name: 'Tidal', logo: tidalLogo, tone: 'light' },
    { name: 'Cardio Miracle', logo: cardioMiracleLogo },
    { name: 'Muscle Moose', logo: muscleMooseLogo, tone: 'deep' },
    { name: 'Pure Fuel', logo: pureFuelLogo, tone: 'dark' },
    { name: 'Novex Biotech', logo: novexBiotechLogo, tone: 'dark' },
    { name: 'Incellderm', logo: incelldermLogo, tone: 'dark' },
    { name: 'Heroine Make', logo: heroineMakeLogo, tone: 'light' },
    // Tier 3: more brands and product lines
    { name: 'Activation', logo: activationLogo, tone: 'dark' },
    { name: 'ageLOC', logo: ageLOCLogo },
    { name: 'AP24', logo: ap24Logo, tone: 'pale' },
    { name: 'Ambr Group', logo: ambrGroupLogo, tone: 'dark' },
    { name: 'Bona Botanica', logo: bonaBotanicaLogo, tone: 'dark' },
    { name: 'Beauty Focus', logo: beautyFocusLogo },
    { name: 'Botalab', logo: botalabLogo, tone: 'dark' },
    { name: 'Epoch', logo: epochLogo, tone: 'deep' },
    { name: 'Lifening', logo: lifeningLogo, tone: 'dark' },
    { name: 'Healthy Home', logo: healthyHomeLogo },
    { name: 'K', logo: kLogo, tone: 'light' },
    { name: 'Kings', logo: kingsLogo, tone: 'light' },
    { name: 'Nutricentials', logo: nutricientialsLogo, tone: 'light' },
    { name: 'Pharmanex', logo: pharmanexLogo, tone: 'pale' },
    { name: 'Relacore', logo: relacoreLogo, tone: 'dark' },
    { name: 'Zantrex', logo: zantrexLogo, tone: 'dark' },
    { name: 'Cool Carats', logo: coolCaratsLogo, tone: 'pale', badge: true },
    { name: 'Hurdle', logo: hurdleLogo, tone: 'deep' },
    { name: 'Modern Color', logo: modernColorLogo, tone: 'light' },
    { name: 'Cronk Nutrients', logo: cronkLogo, tone: 'light' },
    { name: 'Crunchy Cub', logo: crunchyCubLogo, tone: 'pale', badge: true },
    { name: 'Eppinger', logo: eppingerLogo, tone: 'dark' },
    { name: 'uDrippin', logo: udrippinLogo, tone: 'light' },
    { name: 'Mett Wellness', logo: mettWellnessLogo, tone: 'light' },
  ];

  // Dec 4 2026 (Glen's review, item 14): the arm's-length skincare study leads; Sutera (owned by members of Epic's
  // leadership, disclosed on its page) comes second.
  const featuredCases = [
    {
      pillar: 'Sell · Advertise',
      title: 'Premium Skincare Brand: Winning New Customers on Competitors’ Pages',
      marketplace: 'Amazon US',
      region: 'North America',
      objective: 'Measure what each ad placement really costs to win a new customer, then scale the one that worked: competing products’ pages',
      metric: '9.4x',
      metricLabel: 'first-year LTV/CAC on new customers won on competitors’ pages',
      link: '/case-studies/premium-skincare-amazon-conquesting-new-customers',
    },
    {
      pillar: 'Sell · Advertise · Protect',
      title: 'Sutera: Lower Fees, Higher Conversion, Branded Search Won Back',
      marketplace: 'Amazon US',
      region: 'North America',
      objective: 'Cut FBA fees on 18 of 21 products, lift conversion 21% on average in the winning A/B tests and win back branded search from competitors',
      metric: '+21%',
      metricLabel: 'average lift in the 6 winning A/B tests',
      link: '/case-studies/sutera-amazon-fees-conversion-brand-defense',
    },
  ];

  const model = [
    { icon: ShoppingCart, num: '01', title: 'We Buy', desc: 'We purchase your inventory at negotiated wholesale prices. You receive payment on agreed terms; Epic owns the inventory.', tagline: 'Sold to us. We own the stock.' },
    { icon: Store, num: '02', title: 'We Sell', desc: 'We manage listings, pricing, inventory and fulfillment across authorized marketplaces, starting with Amazon.', tagline: 'One system. Every marketplace we sell on.' },
    { icon: Megaphone, num: '03', title: 'We Advertise', desc: 'We fund and manage marketplace advertising, optimizing campaigns for profitable sales, not simply higher spend.', tagline: 'We fund. We optimize.' },
    { icon: ShieldCheck, num: '04', title: 'We Protect', desc: 'Where applicable, we price at or above your MAP, monitor unauthorized sellers, document suspected violations and pursue appropriate enforcement.', tagline: 'Your brand. Our defense.' },
  ];

  return (
    <div ref={rootRef} className={PAGE_BG}>
      <StructuredData data={organizationSchema} />
      <StructuredData data={founderSchema} />
      <StructuredData data={websiteSchema} />
      <StructuredData data={getWebPageSchema('Home', `${siteConfig.url}`, 'Top-tier Amazon wholesale trade partner (an authorized Amazon reseller) and marketplace operator that purchases inventory and sells it on Amazon, Walmart, eBay, TikTok Shop, Temu and other international marketplaces')} />
      <StructuredData data={getFAQPageSchema(HOME_FAQ.map((f) => ({ question: f.q, answer: f.a })), `${siteConfig.url}/`)} />
      {serviceSchemas.map((schema) => (
        <StructuredData key={schema['@id']} data={schema} />
      ))}

      {/* Chapter rail (wide screens): real links to each chapter; the line fills as you read. */}
      <ChapterRail chapters={VISIBLE_CHAPTERS} label="Homepage chapters" />

      {/* 01 Hero: the answer first. Dims and lifts away as the brands chapter rises over it (desktop). */}
      <section id="wholesale-trade-partner" data-chapter className="relative scroll-mt-20 pt-32 sm:pt-36 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Decorative: loads after the text and buttons, when the browser is idle */}
        <DeferredMount>
          <ParticlesBackground />
        </DeferredMount>

        <div data-story="hero-inner" className={`relative z-10 ${HOME_INNER}`}>
          <ChapterMarker id="wholesale-trade-partner" accent="text-[var(--pop)] orange:text-[#101828]" />
          {/* Text and globe share one row, centered on each other (desktop). On phones the globe sits faintly behind the text. */}
          <div className="relative lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-center lg:gap-10">
            <div className="relative z-10">
              <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6 ${HEAD}`}>
                We Buy It. You Profit.&trade;
              </h1>
              <p className={`${LEAD} max-w-3xl mb-10`}>
                Epic Global Inc. is a top-tier Amazon wholesale trade partner, meaning an authorized Amazon reseller. We buy your inventory at negotiated wholesale prices, then take on the advertising, marketplace fees, fulfillment and day-to-day selling across Amazon, Walmart and international markets&mdash;all at our expense.
                <strong className={`block mt-3 text-xl sm:text-2xl font-semibold ${HEAD}`}>You keep the brand.</strong>
              </p>
              {/* Phones: the button at its natural width, centered, with "How it works" centered under it. */}
              <div className="flex flex-col items-center sm:flex-row sm:items-center gap-4">
                <CtaButton variant="primary" size="lg" location="Hero Section" />
                <Link
                  href="/case-studies"
                  onClick={() => trackClick('View Case Studies', 'CTA Button', { location: 'Hero Section' })}
                  className={siteConfig.bookACallEnabled ? QUIET_BUTTON : POP_BUTTON}
                >
                  View Case Studies
                </Link>
                <a href="#model" className={`text-base font-semibold underline-offset-4 hover:underline ${HEAD}`}>
                  How it works &darr;
                </a>
              </div>
            </div>
            {/* Decorative: loads after the text and buttons, when the browser is idle */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-30 lg:static lg:opacity-60 lg:aspect-square">
              <DeferredMount>
                <div className="relative h-full w-full animate-[fadeIn_1s_ease-out]">
                  <Globe darkerParticles={true} />
                </div>
              </DeferredMount>
            </div>
          </div>
        </div>
      </section>

      {/* Brands we work with: the logo strip sits right under the hero, still on the first screen. Nu Skin, Young
          Living, NOW Foods, Rodan + Fields and Bucked Up lead (phones show Nu Skin and Young Living first). */}
        <div className="relative z-10 mt-10 sm:mt-8 mb-2 px-4 sm:px-6 lg:px-8">
          <p className={`${HOME_INNER} text-xs font-semibold uppercase tracking-[0.18em] mb-2 ${MUTED}`}>Brands we work with</p>
          {/* On TV-size screens (1880px+, e.g. the office screen) the strip widens to fill the hero, stopping short of
              the chapter dots on the right; smaller screens keep the content width. */}
          <div className="max-w-7xl min-[1880px]:max-w-[min(calc(100vw_-_280px),2200px)] mx-auto"><TrustLogosMarquee brands={brands} /></div>
        </div>

      {/* 04 Buy, Sell, Advertise, Protect: each card lights up on hover (ScrollHighlightSteps). */}
      <section id="model" data-chapter className={CHAPTER}>
        <div className="max-w-7xl mx-auto">
          <ScrollHighlightSteps
            header={
              <>
                <ChapterMarker id="model" />
                <WordReveal
                  lines={['We own the inventory.', 'You keep the brand.']}
                  className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5 pb-1 ${HEAD}`}
                />
                <p className={`${LEAD} max-w-3xl mb-8`}>Four steps, one partner.</p>
              </>
            }
            cards={model.map((card) => {
              const Icon = card.icon;
              // Dec 4 2026 (Brex): each card opens the matching steps on Our Model; the number turns full white on
              // hover or keyboard focus; icon tiles match the At a Glance cards (bigger tile, thinner stroke).
              return (
                <Link
                  key={card.title}
                  href="/our-model#how-it-works"
                  onClick={() => trackClick(`Model card: ${card.title}`, 'Card', { location: 'Model Section' })}
                  className={`${CARD} group relative flex h-full flex-col p-6 outline-none`}
                >
                  <div aria-hidden="true" className={`absolute top-5 right-6 text-4xl font-bold tabular-nums opacity-20 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 ${HEAD}`}>
                    {card.num}
                  </div>
                  <div className={`${ICON_TILE_LG} mb-6`}>
                    <Icon className="w-7 h-7" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className={`${H3} mb-3`}>{card.title}</h3>
                  <p className={`leading-relaxed ${BODY}`}>{card.desc}</p>
                  <span className={`mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${HEAD}`}>
                    Learn more <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
            footer={
              siteConfig.bookACallEnabled ? (
                <div className="flex flex-col sm:flex-row gap-4">
                  <CtaButton variant="secondary" size="md" location="Model Section" />
                </div>
              ) : null
            }
          />
        </div>
      </section>

      {/* 02 Brands we work with: the trust logos, then the proof strip (real numbers in the HTML; they count up once on screen). */}
      {/* 02 At a glance: design R1, option A (Nov 16): the rating ring with four cards in the corners. Even spacing:
          no bottom padding here, so the gap under the marker matches the gap above How it works. */}
      <section id="brands" data-chapter aria-label="Epic Global Inc. at a glance" className="scroll-mt-20 pt-20 pb-0 px-4 sm:px-6 lg:px-8">
        <BrandsProof brands={brands} logos={false} marker={<ChapterMarker id="brands" />} />
      </section>

      {/* 05 How we execute: two featured case studies settle in, then the way to all of them. */}
      <section id="case-studies" data-chapter className="scroll-mt-20 pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className={HOME_INNER}>
          <ChapterMarker id="case-studies" />
          <h2 className={`${H2} mb-10`}>Results and offers from real brands</h2>

          <div data-story="fade-up" className="grid md:grid-cols-2 gap-6 mb-10">
            {featuredCases.map((caseStudy) => (
              <Link key={caseStudy.link} href={caseStudy.link} className={`${CARD_LINK} group p-6 h-full`}>
                <p className={`text-4xl font-bold tracking-tight tabular-nums ${ACCENT}`}>{caseStudy.metric}</p>
                <p className={`text-sm mb-4 ${MUTED}`}>{caseStudy.metricLabel}</p>
                <h3 className={`text-lg font-semibold mb-4 ${HEAD}`}>{caseStudy.title}</h3>

                <span className={`inline-flex items-center gap-2 text-sm font-semibold ${ACCENT}`}>
                  View case study
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <Link href="/case-studies" className={QUIET_BUTTON}>
            View all case studies
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Epic vs other marketplace models: what each model owns and how it earns. No intro paragraph. */}
      <section id="compare" data-chapter className={CHAPTER}>
        <div className={HOME_INNER}>
          <ChapterMarker id="compare" />
          <h2 className={`${H2} mb-8`}>How Epic Compares to Agencies, Distributors and Aggregators</h2>
          <CompareTable />
          <p className={`mt-6 max-w-3xl leading-relaxed ${BODY}`}>
            <strong className={`font-semibold ${HEAD}`}>What makes Epic different?</strong>{' '}
            Epic combines wholesale inventory purchasing with marketplace advertising, catalog management, fulfillment and brand protection. You keep your brand. We buy and operate the inventory.
          </p>
        </div>
      </section>

      {/* Who we're a fit for: after the comparison, right before the questions. */}
      <section id="fit" data-chapter className={CHAPTER}>
        <div className={HOME_INNER}>
          <ChapterMarker id="fit" />
          <h2 className={`${H2} mb-8`}>Is Epic Global the Right Wholesale Partner for Your Brand?</h2>
          <FitColumns />
        </div>
      </section>

      <section id="faq" data-chapter className={CHAPTER}>
        <div className={HOME_INNER}>
          <ChapterMarker id="faq" />
          <h2 className={`${H2} mb-8`}>Common questions</h2>
          <HomeFaq links={faqLinks} />
        </div>
      </section>

      {/* 07 Next step: the closing call to action (only while booking a call is switched on). */}
      {siteConfig.bookACallEnabled ? (
        <section id="next-step" data-chapter className="scroll-mt-20 pt-16 pb-24 px-4 sm:px-6 lg:px-8">
          <div data-story="fade-up" className={HOME_INNER}>
            <ChapterMarker id="next-step" />
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div className="max-w-2xl">
                <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5 ${HEAD}`}>
                  Ready for a wholesale trade partner,<br />not another agency?
                </h2>
                <p className={`${LEAD}`}>
                  If you want execution that looks like a system, let&apos;s map your next 90 days.
                </p>
              </div>
              <CtaButton variant="primary" size="lg" location="Final CTA Section" className="shrink-0 self-start md:self-auto" />
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
