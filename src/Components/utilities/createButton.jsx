const style = {
  button: {
    padding: '8px 12px',
    margin: '4px',
    fontSize: '16px',
    cursor: 'pointer',
    border: '0px',
    borderRadius: '4px',
    backgroundColor: 'transparent',
  },
};

const createButton = (label, onClick) => (
  <button aria-label={label} onClick={onClick} style={style.button}>
    {label}
  </button>
);

export default createButton;