'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { StructuredData, contactPageSchema, getBreadcrumbSchema } from '@/app/components/StructuredData';
import { LeadCaptureForm } from '@/app/components/LeadCaptureForm';
import { ChapterMarker } from '@/app/components/story/StoryKit';
import { BODY, H1, INNER, LEAD, PAGE_BG, QUIET_BUTTON } from '@/app/components/story/tokens';
import '@/app/components/story/story.css';
import { ASSESSMENT_HUBSPOT_FORM_ID } from '@/app/pages/CampaignMarketplaceAssessment';
import { siteConfig } from '@/site/site-config';

/*
 * Contact page (Dec 3 2026, Brex): the one place on the site to reach Epic, linked from the navbar button and the
 * footer. Leads come in through the HubSpot form (the same form as the assessment page) and the team replies by
 * email. No calendar booking: Shane's Aug 14 request to drop "Book a Call" still stands.
 */

// Dec 3 2026 (Brex): the two buttons turn Epic green on hover.
const GREEN_HOVER =
  'transition-colors hover:!border-[var(--pop)] hover:!bg-[var(--pop)] hover:!text-[var(--on-pop)] focus-visible:!border-[var(--pop)]';

export function Contact() {
  return (
    <div className={PAGE_BG}>
      <StructuredData data={contactPageSchema} />
      <StructuredData
        data={getBreadcrumbSchema([
          { name: 'Home', url: `${siteConfig.url}/` },
          { name: 'Contact', url: `${siteConfig.url}/contact` },
        ])}
      />

      <section id="contact" className="px-4 pb-24 pt-32 sm:px-6 lg:px-8">
        <div className={INNER}>
          <ChapterMarker n={1} label="Contact" />
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <h1 className={H1}>Contact Epic Global Inc.</h1>
              <p className={`${LEAD} mt-6`}>
                Tell us about your brand and we&apos;ll reply by email within 2 to 4 business days.
              </p>
              <p className={`mt-4 text-base leading-7 ${BODY}`}>
                Epic Global Inc. is a wholesale trade partner, meaning an authorized Amazon reseller: we buy your inventory and sell it on Amazon, Walmart
                and other marketplaces.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/our-model" className={`${QUIET_BUTTON} ${GREEN_HOVER}`}>
                  How the wholesale model works
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/case-studies" className={`${QUIET_BUTTON} ${GREEN_HOVER}`}>
                  Read the case studies
                </Link>
              </div>
            </div>

            <div
              id="contact-form"
              className="scroll-mt-28 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-slate-100 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] backdrop-blur sm:p-6"
            >
              <h2 className="mb-5 text-2xl font-semibold text-white">Send us a message</h2>
              <LeadCaptureForm
                formId="contact"
                hubspotFormId={ASSESSMENT_HUBSPOT_FORM_ID}
                hubspotDirect
                placementId="contact-page"
                successTitle="Thanks. Your message was sent."
                successMessage="Our team will review your details and reply by email."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
