import { Contact } from '@/app/pages/Contact';
import { createPageMetadata } from '@/site/site-config';

export const metadata = createPageMetadata({
  title: 'Contact Us | Talk to a Wholesale Trade Partner',
  description:
    'Contact Epic Global Inc., the wholesale trade partner that buys inventory and sells it on Amazon, Walmart and more. Tell us about your brand; we reply by email.',
  path: '/contact',
  keywords: ['contact epic global', 'wholesale trade partner', 'sell my brand on amazon'],
});

export default function ContactPage() {
  return <Contact />;
}
