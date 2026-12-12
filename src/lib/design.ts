export const DESIGN_STYLES = [
  { id: 'margin', label: 'Editorial' },
  { id: 'lab', label: 'Modernist' },
  { id: 'journal', label: 'Analog' },
] as const;

export type DesignStyle = (typeof DESIGN_STYLES)[number]['id'];

export const DEFAULT_DESIGN_STYLE: DesignStyle = 'margin';

export function readDesignStyle(): DesignStyle {
  const saved = localStorage.getItem('quill-design-style');
  return DESIGN_STYLES.some((style) => style.id === saved)
    ? (saved as DesignStyle)
    : DEFAULT_DESIGN_STYLE;
}
