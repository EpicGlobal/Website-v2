import { Intelligence } from '@/app/pages/Intelligence';
import { createPageMetadata } from '@/site/site-config';

export const metadata = createPageMetadata({
  title: 'Amazon Brand Protection & Analytics',
  description:
    "How Epic Global uses analytics, demand forecasting and reporting to run brands' Amazon and international marketplace sales, with shared dashboards and reviews.",
  path: '/intelligence',
  keywords: [
    'amazon brand protection',
    'amazon brand protection services',
    'amazon marketplace analytics',
    'demand forecasting',
  ],
});

export default function IntelligencePage() {
  return <Intelligence />;
}
