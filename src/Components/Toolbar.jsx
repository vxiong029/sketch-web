import { useState } from 'react'
import ColorPicker from './ColorPicker'

const Toolbar = ({ color, setColor, brushWidth, setBrushWidth, setDrawingMode }) => {

  return (
    <div>
      <h2>Fill</h2>
      <ColorPicker color={color} setColor={setColor} />
      <h2>Brush Width</h2>
      <input
        id="brush"
        type="range"
        min="1"
        max="20" 
        value={brushWidth}
        onChange={(e) => setBrushWidth(e.target.value)}
      />
      <button onClick={() => setDrawingMode('draw')}>Draw</button>
      <button onClick={() => setDrawingMode('line')}>Line</button>
      <button onClick={() => setDrawingMode('rectangle')}>Rectangle</button>
      <button onClick={() => setDrawingMode('ellipse')}>Ellipse</button>
      <button onClick={() => setDrawingMode('text')}>Text</button>
    </div>
  )
}

export default Toolbar
