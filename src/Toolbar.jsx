import { useState } from 'react'

const Toolbar = ({ color, setColor, brushWidth, setBrushWidth }) => {
  return (
    <div>
      <input 
        type='color' 
        value={color}
        onChange={(e) => setColor(e.target.value)} 
      />
      <input
        id="brush"
        type="range"
        min="1"
        max="20"
        value={brushWidth}
        onChange={(e) => setBrushWidth(e.target.value)}
      />
      <button>Pencil</button>
      <button>Line</button>
      <button>Rectangle</button>
      <button>Ellipse</button>
      <button>Text</button>
    </div>
  )
}

export default Toolbar
