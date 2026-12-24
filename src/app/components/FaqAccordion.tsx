'use client';

import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/components/ui/accordion';
import { BODY, HEAD, RULE } from '@/app/components/story/tokens';
import { MEASURE } from '@/app/components/reading/reading';
import { faqSlug, type Faq, type FaqLink } from '@/app/data/faqs';

/**
 * The FAQ list used on /faq and in the Knowledge Base's FAQs view. Every answer is in the HTML (force-mounted); any
 * number can be open at once. links: Learn more links keyed by article slug (published articles only).
 */
export function FaqAccordion({
  faqs,
  links = {},
  open,
  onOpenChange,
}: {
  faqs: Faq[];
  links?: Record<string, FaqLink>;
  open: string[];
  onOpenChange: (value: string[]) => void;
}) {
  return (
    <Accordion type="multiple" value={open} onValueChange={onOpenChange} className={`border-t ${RULE}`}>
      {faqs.map((faq) => (
        <AccordionItem key={faqSlug(faq.question)} id={faqSlug(faq.question)} value={faqSlug(faq.question)} className={`scroll-mt-28 border-b last:border-b ${RULE}`}>
          <AccordionTrigger
            className={`py-6 text-lg sm:text-xl font-semibold leading-snug hover:no-underline underline-offset-4 decoration-1 focus-visible:ring-0 focus-visible:underline [&:hover>span]:underline ${HEAD} [&>svg]:size-5 [&>svg]:duration-300 motion-reduce:[&>svg]:transition-none hover:[&>svg]:rotate-[135deg] [&[data-state=open]>svg]:rotate-[135deg] [&>svg]:translate-y-1 [&>svg]:text-[var(--pop)] orange:[&>svg]:text-orange-800`}
          >
            <span>{faq.question}</span>
          </AccordionTrigger>
          <AccordionContent forceMount className={`${MEASURE} text-base sm:text-[1.0625rem] leading-relaxed pb-6 ${BODY}`}>
            {faq.answer}
            {faq.sources && (
              <span className="flex flex-wrap gap-x-6 gap-y-2 mt-3">
                {faq.sources.map((s) =>
                  s.href.startsWith('/') ? (
                    <Link key={s.href} href={s.href} className="font-medium underline underline-offset-4">
                      {s.label}
                    </Link>
                  ) : (
                    <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ),
                )}
              </span>
            )}
            {faq.learnMore && links[faq.learnMore] && (
              <span className="block mt-3">
                <Link href={links[faq.learnMore].href} className="font-medium underline underline-offset-4">
                  Learn more: {links[faq.learnMore].title}
                </Link>
              </span>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
