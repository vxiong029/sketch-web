import { useState } from 'react'

function Toolbar() {
    function handleColorChange(color) {
      console.log('Color changed', color);
    }

  return (
      <div>
        <input type='color' onClick={(e) => handleColorChange(e.target.value)} />
        <button>Pencil</button>
        <button>Line</button>
        <button>Rectangle</button>
        <button>Ellipse</button>
        <button>Text</button>
      </div>
  )
}

export default Toolbar
