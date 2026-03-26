import { useState } from 'react'
import ColorPicker from './ColorPicker'

const Toolbar = ({ color, setColor, brushWidth, setBrushWidth, setToolMode }) => {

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
      <button onClick={() => setToolMode('draw')}>Draw</button>
      <button onClick={() => setToolMode('line')}>Line</button>
      <button onClick={() => setToolMode('rectangle')}>Rectangle</button>
      <button onClick={() => setToolMode('ellipse')}>Ellipse</button>
      <button onClick={() => setToolMode('text')}>Text</button>
    </div>
  )
}

export default Toolbar
