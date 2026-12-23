/**
 * Link-preview card for each Knowledge Base article (LinkedIn, Slack, iMessage, X).
 * Made with Next's built-in image generator when a link preview asks for it; it adds nothing to page load.
 */
import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';
import { getPublishedArticle } from '@/app/data/knowledgeArticles';
import { OG_MARK, OG_WORDMARK } from '@/app/data/ogImages';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
// Like the article page: made on request, and a 404 until the article is published (no early title).
export const dynamic = 'force-dynamic';
export const alt = 'Epic Global Inc. Knowledge Base article';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getPublishedArticle(slug);
  if (!article) notFound();
  const title = article.title;
  const category = article.category;
  const titleSize = title.length > 60 ? 54 : title.length > 36 ? 64 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0B1020 0%, #13203A 60%, #0F2A2E 100%)',
          color: '#FFFFFF',
          padding: '56px 72px 0 72px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={OG_MARK} width={59} height={80} />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={OG_WORDMARK} width={220} height={44} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, color: '#BBD959' }}>KNOWLEDGE BASE</div>
          <div style={{ display: 'flex', fontSize: titleSize, lineHeight: 1.12, maxWidth: 1040 }}>{title}</div>
          {category ? <div style={{ display: 'flex', fontSize: 28, color: '#A9B4C8' }}>{category}</div> : null}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: 24, color: '#A9B4C8', paddingBottom: 22 }}>
            epicglobalinc.com
          </div>
          <div style={{ display: 'flex', height: 12, margin: '0 -72px', background: 'linear-gradient(90deg, #F68932, #BBD959, #0068B4)' }} />
        </div>
      </div>
    ),
    size,
  );
}
