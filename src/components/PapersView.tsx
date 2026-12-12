import {
  ArrowUpRight,
  BookOpen,
  FileText,
  Library,
  MessageSquareQuote,
  Plus,
  Search,
  Tags,
  X,
} from 'lucide-react';
import type { Paper } from '../../shared/types';
import { IS_STATIC_DEMO } from '../lib/api';
import { plural } from '../lib/format';
import { EmptyState } from './EmptyState';
import { PaperCard } from './PaperCard';

interface PapersViewProps {
  papers: Paper[];
  totalCount: number;
  query: string;
  selection: Set<string>;
  onToggleSelect: (id: string) => void;
  onClearSelection: () => void;
  onOpen: (id: string) => void;
  onAddPaper: () => void;
  onExportSynthesis: () => void;
  filtered: boolean;
  onClearFilters: () => void;
  exporting: boolean;
}

export function PapersView({
  papers,
  totalCount,
  query,
  selection,
  onToggleSelect,
  onClearSelection,
  onOpen,
  onAddPaper,
  onExportSynthesis,
  filtered,
  onClearFilters,
  exporting,
}: PapersViewProps) {
  const quoteCount = papers.reduce((sum, paper) => sum + paper.quotes.length, 0);
  const venueCount = new Set(papers.map((paper) => paper.journal).filter(Boolean)).size;
  const topicCount = new Set(papers.flatMap((paper) => paper.topics)).size;

  return (
    <div className="library-page w-full">
      <section className="library-hero">
        <div className="library-hero-copy">
          <div className="library-kicker">Your research desk</div>
          <h1 className="library-title">
            A home for ideas <em>worth keeping.</em>
          </h1>
          <p className="library-description">
            Papers, passages, and patterns—gathered in one thoughtful workspace.
            {IS_STATIC_DEMO
              ? ' This demo keeps changes in this browser.'
              : ' Your library stays yours, as Markdown files.'}
          </p>
        </div>
        <div className="library-hero-action">
          <button className="btn btn-primary" onClick={onAddPaper}>
            <Plus size={16} /> Add paper <ArrowUpRight size={14} />
          </button>
        </div>
      </section>

      <section className="library-stats" aria-label="Library overview">
        <div className="library-stat">
          <span className="library-stat-icon"><Library size={17} /></span>
          <span>
            <strong className="library-stat-value">{totalCount}</strong>
            <span className="library-stat-label">Papers in library</span>
          </span>
        </div>
        <div className="library-stat">
          <span className="library-stat-icon"><MessageSquareQuote size={17} /></span>
          <span>
            <strong className="library-stat-value">{quoteCount}</strong>
            <span className="library-stat-label">Quotes in this view</span>
          </span>
        </div>
        <div className="library-stat">
          <span className="library-stat-icon"><BookOpen size={17} /></span>
          <span>
            <strong className="library-stat-value">{venueCount}</strong>
            <span className="library-stat-label">Venues represented</span>
          </span>
        </div>
        <div className="library-stat">
          <span className="library-stat-icon"><Tags size={17} /></span>
          <span>
            <strong className="library-stat-value">{topicCount}</strong>
            <span className="library-stat-label">Themes in this view</span>
          </span>
        </div>
      </section>

      {selection.size > 0 ? (
        <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-accent/25 bg-accent-soft px-4 py-3 text-[13px] text-accent">
          <span className="font-semibold">{plural(selection.size, 'paper')} selected</span>
          <button
            className="btn btn-primary btn-sm ml-auto"
            onClick={onExportSynthesis}
            disabled={exporting}
          >
            <FileText size={13} />
            {exporting ? 'Exporting…' : 'Export synthesis .md'}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={onClearSelection}>
            <X size={12} /> Clear
          </button>
        </div>
      ) : null}

      <div className="library-section-heading">
        <div>
          <h2>Paper collection</h2>
          <p>
            {plural(papers.length, 'paper')} in view
            {filtered
              ? ` · filtered from ${totalCount}`
              : IS_STATIC_DEMO
                ? ' · browser demo collection'
                : ' · stored as individual Markdown files'}
          </p>
        </div>
        {filtered ? (
          <span className="hidden items-center gap-1 text-[11px] font-semibold text-accent sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Filtered view
          </span>
        ) : null}
      </div>

      {papers.length === 0 ? (
        totalCount === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="Start your research library"
            description="Paste a DOI or publisher URL in the top bar, or add a paper manually. Quill extracts metadata and stores everything as plain Markdown."
            action={
              <button className="btn btn-primary" onClick={onAddPaper}>
                Add your first paper
              </button>
            }
          />
        ) : (
          <EmptyState
            icon={Search}
            title="No papers match those filters"
            description="Try a broader search, remove a facet, or clear the reading-status filters."
            action={
              <button className="btn" onClick={onClearFilters}>
                Clear filters
              </button>
            }
          />
        )
      ) : (
        <>
          <div className="paper-grid grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {papers.map((paper) => (
              <PaperCard
                key={paper.id}
                paper={paper}
                query={query}
                selected={selection.has(paper.id)}
                onToggleSelect={onToggleSelect}
                onOpen={onOpen}
              />
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-line/80 pt-4 text-[11px] text-faint">
            <span>Showing {papers.length} of {totalCount} papers</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {IS_STATIC_DEMO ? 'Browser demo' : 'Saved locally'}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
