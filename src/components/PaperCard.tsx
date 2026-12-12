import { ArrowUpRight, Check, MessageSquareQuote } from 'lucide-react';
import type { Paper } from '../../shared/types';
import { cn, formatAuthors, plural } from '../lib/format';
import { Highlight } from './Highlight';
import { MethodologyTag, StatusBadge } from './Tags';

interface PaperCardProps {
  paper: Paper;
  query: string;
  selected?: boolean;
  onToggleSelect?: (id: string) => void;
  onOpen: (id: string) => void;
}

export function PaperCard({ paper, query, selected, onToggleSelect, onOpen }: PaperCardProps) {
  return (
    <article
      className={cn(
        'paper-card card group flex cursor-pointer flex-col transition',
        selected && 'border-accent/50 ring-1 ring-accent/20',
      )}
      data-status={paper.status}
      onClick={() => onOpen(paper.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpen(paper.id);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open ${paper.title}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusBadge status={paper.status} />
          <MethodologyTag methodology={paper.methodology} />
        </div>
        {onToggleSelect ? (
          <button
            className={cn(
              'flex h-5 w-5 shrink-0 items-center justify-center rounded border transition',
              selected
                ? 'border-accent bg-accent text-paper dark:text-[#1c1a17]'
                : 'border-line text-transparent opacity-0 hover:border-accent/50 group-hover:opacity-100 focus:opacity-100',
            )}
            onClick={(event) => {
              event.stopPropagation();
              onToggleSelect(paper.id);
            }}
            aria-label={selected ? 'Remove from synthesis selection' : 'Add to synthesis selection'}
            aria-pressed={selected}
          >
            <Check size={12} strokeWidth={3} />
          </button>
        ) : null}
      </div>

      <h3 className="paper-card__title">
        <Highlight text={paper.title} query={query} />
      </h3>

      <p className="paper-card__byline">
        <Highlight text={formatAuthors(paper.authors)} query={query} />
        {paper.year ? <span className="text-faint"> · {paper.year}</span> : null}
        {paper.journal ? (
          <>
            <span className="text-faint"> · </span>
            <Highlight text={paper.journal} query={query} />
          </>
        ) : null}
      </p>

      {paper.takeaway ? (
        <div className="paper-card__takeaway">
          <span className="paper-card__takeaway-label">Key takeaway</span>
          <span className="line-clamp-3">
            <Highlight text={paper.takeaway} query={query} />
          </span>
        </div>
      ) : (
        <div className="paper-card__takeaway italic">No takeaway recorded yet.</div>
      )}

      {paper.topics.length ? (
        <div className="paper-card__topics">
          {paper.topics.slice(0, 4).map((topic) => (
            <span
              key={topic}
              className="paper-card__topic"
            >
              <Highlight text={topic} query={query} />
            </span>
          ))}
        </div>
      ) : null}

      <div className="paper-card__footer flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1">
          <MessageSquareQuote size={12} />
          {plural(paper.quotes.length, 'quote')}
        </span>
        <ArrowUpRight
          size={14}
          className="text-faint opacity-0 transition group-hover:opacity-100"
        />
      </div>
    </article>
  );
}
