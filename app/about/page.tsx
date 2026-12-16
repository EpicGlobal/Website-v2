import { About } from '@/app/pages/About';
import { createPageMetadata } from '@/site/site-config';

export const metadata = createPageMetadata({
  title: 'About Epic Global Inc. | Wholesale Trade Partner',
  description:
    "Founder-led wholesale trade partner: Epic Global buys brands' inventory and sells it on Amazon, Walmart and leading marketplaces in about 40 countries.",
  path: '/about',
  keywords: [
    'about epic global',
    'amazon wholesale partner',
    'global ecommerce operations',
  ],
});

export default function AboutPage() {
  return <About />;
}
