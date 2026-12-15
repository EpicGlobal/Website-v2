import type { Metadata } from 'next';
import { ThankYouRedirect } from './ThankYouRedirect';

export const metadata: Metadata = {
  title: 'Thank You',
  description: 'Thanks for contacting Epic Global. We reply by email.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="4;url=/" />
      <ThankYouRedirect />
    </>
  );
}
