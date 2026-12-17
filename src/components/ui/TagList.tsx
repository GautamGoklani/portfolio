import styles from './TagList.module.css';

/**
 * Tech and skill labels as one uppercase line: REACT / TYPESCRIPT / NODE.JS.
 *
 * It's a real `<ul>`, so a screen reader announces how many items there are;
 * the slashes are drawn in CSS and never read out.
 */
export default function TagList({
  items,
  label,
  className,
}: {
  items: readonly string[];
  /** Accessible name for the list, e.g. "Tech used". */
  label: string;
  className?: string;
}) {
  return (
    <ul aria-label={label} className={`cap ${styles.list} ${className ?? ''}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
