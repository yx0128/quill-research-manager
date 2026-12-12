export const DESIGN_STYLES = [
  { id: 'margin', label: 'Margin Notes' },
  { id: 'lab', label: 'Research Lab' },
  { id: 'journal', label: 'Field Journal' },
] as const;

export type DesignStyle = (typeof DESIGN_STYLES)[number]['id'];

export const DEFAULT_DESIGN_STYLE: DesignStyle = 'margin';

export function readDesignStyle(): DesignStyle {
  const saved = localStorage.getItem('quill-design-style');
  return DESIGN_STYLES.some((style) => style.id === saved)
    ? (saved as DesignStyle)
    : DEFAULT_DESIGN_STYLE;
}
