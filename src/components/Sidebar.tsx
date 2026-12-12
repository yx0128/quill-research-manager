import {
  BookMarked,
  Database,
  Download,
  Feather,
  FileSpreadsheet,
  FileText,
  Library,
  MessageSquareQuote,
  Moon,
  Plus,
  Sun,
  Table2,
  Type,
  X,
} from 'lucide-react';
import type { LibraryStats } from '../../shared/types';
import { STATUSES, STATUS_LABELS } from '../../shared/types';
import type { Facets, Filters } from '../lib/filters';
import { IS_STATIC_DEMO } from '../lib/api';
import { cn, plural } from '../lib/format';

export type View = 'papers' | 'quotes' | 'matrix';

interface SidebarProps {
  view: View;
  onViewChange: (view: View) => void;
  stats: LibraryStats;
  facets: Facets;
  filters: Filters;
  visibleCount: number;
  theme: 'light' | 'dark';
  readingFont: 'serif' | 'sans';
  onToggleTheme: () => void;
  onToggleFont: () => void;
  onAddPaper: () => void;
  onToggleStatus: (status: Filters['status'][number]) => void;
  onPickFilter: (key: 'topic' | 'methodology', value: string) => void;
  onExport: (kind: 'papers' | 'quotes' | 'bib') => void;
  onExportSynthesis: () => void;
  onCloseMobile?: () => void;
}

const STATUS_DOTS: Record<string, string> = {
  'to-read': 'bg-slate-400',
  reading: 'bg-amber-500',
  read: 'bg-emerald-500',
  cited: 'bg-violet-500',
};

export function Sidebar({
  view,
  onViewChange,
  stats,
  facets,
  filters,
  visibleCount,
  theme,
  readingFont,
  onToggleTheme,
  onToggleFont,
  onAddPaper,
  onToggleStatus,
  onPickFilter,
  onExport,
  onExportSynthesis,
  onCloseMobile,
}: SidebarProps) {
  const nav = [
    { id: 'papers' as const, label: 'Papers', icon: Library, count: stats.total },
    { id: 'quotes' as const, label: 'Quotes Feed', icon: MessageSquareQuote, count: stats.quotes },
    { id: 'matrix' as const, label: 'Literature Matrix', icon: Table2, count: null },
  ];

  return (
    <div className="sidebar-panel flex h-full flex-col">
      <div className="sidebar-brand flex items-center justify-between px-5 pb-5 pt-6">
        <div className="flex items-center gap-2.5">
          <div className="brand-mark grid h-10 w-10 place-items-center rounded-2xl bg-accent text-paper shadow-sm dark:text-[#10231e]">
            <Feather size={19} strokeWidth={2.1} />
          </div>
          <div className="leading-tight">
            <div className="text-[15px] font-bold tracking-[0.08em]">QUILL</div>
            <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-faint">
              Research desk
            </div>
          </div>
        </div>
        {onCloseMobile ? (
          <button className="btn btn-ghost p-1.5 lg:hidden" onClick={onCloseMobile} aria-label="Close menu">
            <X size={16} />
          </button>
        ) : null}
      </div>

      <div className="sidebar-content flex-1 overflow-y-auto pb-2">
        <div className="sidebar-add-section px-4">
          <button className="btn btn-primary w-full" onClick={onAddPaper}>
            <Plus size={14} /> Add paper
          </button>
        </div>

        <nav className="sidebar-nav mt-4 space-y-0.5 px-2">
        {nav.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={cn('nav-item', view === item.id && 'nav-item-active')}
              aria-label={item.label}
              onClick={() => {
                onViewChange(item.id);
                onCloseMobile?.();
              }}
            >
              <Icon size={15} strokeWidth={1.9} />
              <span className="flex-1">{item.label}</span>
              {item.count !== null ? (
                <span className="text-2xs tabular-nums text-faint">{item.count}</span>
              ) : null}
            </button>
          );
        })}
      </nav>

        <div className="sidebar-status mt-5 px-2">
        <div className="sidebar-heading">Reading status</div>
        <div className="space-y-0.5">
          {STATUSES.map((status) => {
            const active = filters.status.includes(status);
            return (
              <button
                key={status}
                onClick={() => onToggleStatus(status)}
                className={cn(
                  'flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] transition hover:bg-raised',
                  active ? 'text-ink' : 'text-muted',
                )}
              >
                <span className={cn('h-1.5 w-1.5 rounded-full', STATUS_DOTS[status])} />
                <span className="flex-1">{STATUS_LABELS[status]}</span>
                <span className="text-2xs tabular-nums text-faint">{stats.byStatus[status]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {facets.topics.length > 0 ? (
        <div className="sidebar-topics mt-4 px-2">
          <div className="sidebar-heading">Topics</div>
          <div className="flex flex-wrap gap-1 px-1">
            {facets.topics.slice(0, 8).map((topic) => (
              <button
                key={topic.name}
                className={cn('chip !px-2 !py-0.5 !text-2xs', filters.topic === topic.name && 'chip-active')}
                onClick={() => onPickFilter('topic', topic.name)}
                title={`${plural(topic.count, 'paper')} on ${topic.name}`}
              >
                {topic.name}
                <span className="opacity-60">{topic.count}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {facets.methodologies.length > 0 ? (
        <div className="sidebar-methods mt-4 px-2">
          <div className="sidebar-heading">Methodology</div>
          <div className="flex flex-wrap gap-1 px-1">
            {facets.methodologies.slice(0, 6).map((method) => (
              <button
                key={method.name}
                className={cn(
                  'chip !px-2 !py-0.5 !text-2xs',
                  filters.methodology === method.name && 'chip-active',
                )}
                onClick={() => onPickFilter('methodology', method.name)}
              >
                {method.name}
                <span className="opacity-60">{method.count}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="sidebar-exports mt-5 px-2 pb-3">
        <div className="sidebar-heading">Export</div>
        <div className="sidebar-export-actions space-y-0.5">
          <button
            className="nav-item"
            onClick={() => onExport('papers')}
            aria-label="Download papers CSV"
            title="Download papers.csv"
          >
            <FileSpreadsheet size={14} /> <span className="flex-1">papers.csv</span>
            <Download size={12} className="text-faint" />
          </button>
          <button
            className="nav-item"
            onClick={() => onExport('quotes')}
            aria-label="Download quotes CSV"
            title="Download quotes.csv"
          >
            <FileSpreadsheet size={14} /> <span className="flex-1">quotes.csv</span>
            <Download size={12} className="text-faint" />
          </button>
          <button
            className="nav-item"
            onClick={() => onExport('bib')}
            aria-label="Download BibTeX library"
            title="Download library.bib"
          >
            <BookMarked size={14} /> <span className="flex-1">library.bib</span>
            <Download size={12} className="text-faint" />
          </button>
          <button
            className="nav-item"
            onClick={onExportSynthesis}
            disabled={visibleCount === 0}
            aria-label="Export synthesis Markdown"
            title="Export synthesis Markdown"
          >
            <FileText size={14} />
            <span className="flex-1">Synthesis .md</span>
            <span className="text-2xs tabular-nums text-faint">{visibleCount}</span>
          </button>
        </div>
      </div>
      </div>

      <div className="sidebar-footer shrink-0 border-t border-line px-3 py-3">
        <div className="flex items-center gap-1">
          <button
            className="btn btn-ghost flex-1 justify-start gap-2 text-xs"
            onClick={onToggleTheme}
            title="Toggle light / dark theme"
            aria-label="Toggle light or dark theme"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button
            className="btn btn-ghost flex-1 justify-start gap-2 text-xs"
            onClick={onToggleFont}
            title="Toggle serif / sans reading font"
            aria-label="Toggle serif or sans reading font"
          >
            <Type size={14} />
            {readingFont === 'serif' ? 'Serif' : 'Sans'}
          </button>
        </div>
        <div className="mt-2 flex items-center gap-1.5 px-1 text-2xs text-faint">
          <Database size={11} />
          {IS_STATIC_DEMO ? 'Browser demo storage' : 'Flat files in'}{' '}
          {IS_STATIC_DEMO ? null : <code className="font-mono">data/</code>}
        </div>
      </div>
    </div>
  );
}
