import { FAQ } from '@/app/pages/FAQ';
import { FAQS } from '@/app/data/faqs';
import { faqLearnMore } from '@/app/data/knowledgeArticles';
import { createPageMetadata } from '@/site/site-config';

export const metadata = createPageMetadata({
  title: 'Wholesale Trade Partner FAQ',
  description:
    "Answers about Epic's wholesale model: 1P vs 3P on Amazon, who pays ads and fees, our warehouse, unauthorized sellers and where we sell in about 40 countries.",
  path: '/faq',
  keywords: ['faq', 'marketplace operator faq', 'wholesale trade partner faq', 'Amazon 1P vs 3P'],
});

export default function FAQPage() {
  return <FAQ links={faqLearnMore(FAQS.map((f) => f.learnMore))} />;
}
