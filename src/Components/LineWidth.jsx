import './ColorPicker.css';

const LineWidth = ({ lineWidth, setLineWidth }) => {
  return (
    <div className='linewidth-container'>
      <input 
        aria-label="Line Width" 
        aria-required="true" 
        type="range" 
        min="1" 
        max="20" 
        value={lineWidth} 
        onChange={(e) => setLineWidth(e.target.value)} 
        />
      <div>
        {lineWidth}px
      </div>
    </div>
  )
}

export default LineWidth
