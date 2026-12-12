import { ClipboardCopy, MessageSquareQuote, ExternalLink } from 'lucide-react';
import { QUOTE_ROLES } from '../../shared/types';
import type { QuoteResult } from '../lib/filters';
import { formatQuoteCitation, plural } from '../lib/format';
import { EmptyState } from './EmptyState';
import { Highlight } from './Highlight';
import { RoleTag } from './Tags';

interface QuotesViewProps {
  rows: QuoteResult[];
  roleFiltered: boolean;
  query: string;
  onOpenPaper: (id: string) => void;
  onCopy: (text: string) => void;
  onClearFilters: () => void;
}

export function QuotesView({
  rows,
  roleFiltered,
  query,
  onOpenPaper,
  onCopy,
  onClearFilters,
}: QuotesViewProps) {
  if (rows.length === 0) {
    return (
      <div className="mx-auto w-full max-w-4xl px-3 py-8 sm:px-5">
        <EmptyState
          icon={MessageSquareQuote}
          title="No quotes in this view"
          description="Quotes you save inside a paper appear here as a searchable reading feed. Try clearing filters or add a quote to a paper."
          action={
            <button className="btn" onClick={onClearFilters}>
              Clear filters
            </button>
          }
        />
      </div>
    );
  }

  const renderRow = ({ paper, quote }: QuoteResult) => (
    <article key={`${paper.id}-${quote.id}`} className="quote-card card p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <button
          className="group inline-flex items-center gap-1.5 text-left text-xs text-muted hover:text-ink"
          onClick={() => onOpenPaper(paper.id)}
        >
          <span className="font-medium text-ink">
            <Highlight text={paper.title} query={query} />
          </span>
          <ExternalLink size={11} className="opacity-40 group-hover:opacity-100" />
        </button>
        <div className="flex items-center gap-1.5">
          <RoleTag role={quote.role} />
          {quote.reference ? (
            <span className="rounded border border-line px-1.5 py-0.5 text-2xs text-faint">
              {quote.reference}
            </span>
          ) : null}
        </div>
      </div>

      <blockquote className="quote-card__text mt-3 font-reading text-[15px] leading-7 text-ink">
        <Highlight text={quote.text} query={query} />
      </blockquote>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-2xs text-faint">
            {paper.authors[0] ?? 'Unknown'} {paper.authors.length > 1 ? 'et al.' : ''}
            {paper.year ? `, ${paper.year}` : ''}
          </span>
          {quote.keywords.slice(0, 4).map((keyword) => (
            <span
              key={keyword}
              className="rounded bg-raised px-1.5 py-0.5 text-2xs text-muted"
            >
              {keyword}
            </span>
          ))}
        </div>
        <button
          className="btn btn-ghost btn-sm text-2xs"
          onClick={() => onCopy(formatQuoteCitation(paper, quote))}
        >
          <ClipboardCopy size={12} /> Copy citation
        </button>
      </div>
    </article>
  );

  if (roleFiltered) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-3 px-3 py-7 sm:px-5 lg:px-7">
        <header className="workspace-page-heading">
          <div>
            <div className="workspace-page-kicker">Collected passages</div>
            <h1 className="workspace-page-title">Quotes Feed</h1>
            <p className="mt-1 text-[13px] text-muted">The lines that make a source worth returning to.</p>
          </div>
          <span className="view-count">{plural(rows.length, 'quote')}</span>
        </header>
        {rows.map(renderRow)}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-7 px-3 py-7 sm:px-5 lg:px-7">
      <header className="workspace-page-heading">
        <div>
          <div className="workspace-page-kicker">Collected passages</div>
          <h1 className="workspace-page-title">Quotes Feed</h1>
          <p className="mt-1 text-[13px] text-muted">The lines that make a source worth returning to.</p>
        </div>
        <span className="view-count">{plural(rows.length, 'quote')}</span>
      </header>
      {QUOTE_ROLES.map((role) => {
        const group = rows.filter((row) => row.quote.role === role);
        if (group.length === 0) return null;
        return (
          <section key={role}>
            <div className="mb-2 flex items-center gap-2">
              <RoleTag role={role} />
              <span className="text-2xs text-faint">{plural(group.length, 'quote')}</span>
              <span className="h-px flex-1 bg-line" />
            </div>
            <div className="space-y-3">{group.map(renderRow)}</div>
          </section>
        );
      })}
    </div>
  );
}
