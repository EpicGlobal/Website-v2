import { UserCheck } from 'lucide-react';
import { AUTHOR_BIOS } from '@/app/data/authors';

/**
 * Who stands behind a page (Google: "Is it obvious who wrote the content?"). Shows the writer only.
 * Dec 22 2026 (Brex): articles never say who reviewed them, on the page or in the schema. The approval stays recorded
 * in the article's front matter. The matching schema is articleAuthor() in StructuredData.tsx.
 */
export function Byline({
  author,
  writer,
  className = '',
}: {
  /** The writer's name from the front matter; without it the line says "Written by the Epic team". */
  author?: string;
  /** Override the whole first half, e.g. "Prepared by the Epic team" on case studies. */
  writer?: string;
  className?: string;
}) {
  const bio = !writer && author ? AUTHOR_BIOS[author] : undefined;

  // Dec 3 2026 (Brex): an author with a bio gets a subtle toggle on their name; the bio is in the HTML either way.
  if (bio && author) {
    return (
      <details className={`group relative ${className}`}>
        <summary className="flex cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
          <UserCheck className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>
            {'Written by '}
            <span className="underline decoration-dotted underline-offset-4 group-open:decoration-solid hover:text-[var(--pop)]">
              {author}
            </span>
          </span>
        </summary>
        <div className="absolute left-0 top-full z-30 mt-2 w-[min(34rem,85vw)] rounded-xl border border-white/15 bg-slate-900/95 p-4 text-sm leading-6 text-slate-200 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] backdrop-blur">
          <p className="font-semibold">{author}, {bio.jobTitle}, Epic Global Inc.</p>
          {bio.bio ? <p className="mt-1">{bio.bio}</p> : null}
        </div>
      </details>
    );
  }

  return (
    <p className={`flex items-center gap-2 ${className}`}>
      <UserCheck className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
      <span>
        {writer ?? (author ? `Written by ${author}` : 'Written by the Epic team')}
      </span>
    </p>
  );
}
