/**
 * Our Model, "How Epic's Wholesale Model Compares". Dec 4 2026 (Glen's review, item 18): the same table as the homepage
 * (Epic, Agency, Distributor, Aggregator; same rows and answers), so the same question never gets two answers one click
 * apart. Edit the rows in src/app/components/home/SkimSections.tsx.
 */
import { CompareTable as SignalTable } from '@/app/components/home/SkimSections';

export function CompareTable() {
  return <SignalTable />;
}
