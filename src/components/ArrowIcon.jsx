export default function ArrowIcon({ direction = 'right', size = 14, className = '' }) {
  const paths = {
    right: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    upRight: <><path d="M7 17 17 7"/><path d="M8 7h9v9"/></>,
    left: <><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></>,
    down: <><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></>,
    up: <><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></>,
  };
  return <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >{paths[direction] || paths.right}</svg>;
}
