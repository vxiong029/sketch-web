import './ColorPicker.css';

// TODO: add more options like opacity, gradient, etc.
const ColorPicker = ({ color, setColor }) => {
  return (
    <div className='colorpicker-container'>
      <input 
        id='color-picker'
        type='color' 
        value={color}
        aria-label='color picker'
        aria-required='true'
        onChange={(e) => setColor(e.target.value)} 
      />
      <div>
        {color}
      </div>
    </div>
  )
}

export default ColorPicker
