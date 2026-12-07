import { KnowledgeBase, type KnowledgeBaseFilters } from '@/app/pages/KnowledgeBase';
import { faqLearnMore, publishedArticles, toArticleCard } from '@/app/data/knowledgeArticles';
import { FAQS } from '@/app/data/faqs';
import { createPageMetadata } from '@/site/site-config';

export const metadata = createPageMetadata({
  title: 'Amazon and Marketplace Guides for Brands',
  description:
    'Operator-grade playbooks, checklists and definitions for running Amazon, Walmart and international marketplaces: advertising, inventory and brand protection.',
  path: '/knowledge-base',
  keywords: [
    'marketplace knowledge base',
    'ecommerce playbooks',
    'brand protection guides',
  ],
});

type KnowledgeBasePageProps = {
  searchParams: Promise<{
    category?: string;
    pillar?: string;
    marketplace?: string;
    view?: string;
  }>;
};

function readFilterValue(value: string | undefined) {
  return value ?? 'All';
}

export default async function KnowledgeBasePage({ searchParams }: KnowledgeBasePageProps) {
  const params = await searchParams;

  const initialFilters: KnowledgeBaseFilters = {
    category: readFilterValue(params.category),
    pillar: readFilterValue(params.pillar),
    marketplace: readFilterValue(params.marketplace),
    view: params.view === 'faq' ? 'faq' : 'articles',
  };

  // Published articles only, card fields only: drafts and the publishing calendar never reach the browser.
  return (
    <KnowledgeBase
      initialFilters={initialFilters}
      articles={publishedArticles().map(toArticleCard)}
      faqLinks={faqLearnMore(FAQS.map((f) => f.learnMore))}
    />
  );
}
