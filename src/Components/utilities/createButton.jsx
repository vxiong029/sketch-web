const createButton = (label, onClick) => (
  <button aria-label={label} onClick={onClick}>{label}</button>
);

export default createButton;