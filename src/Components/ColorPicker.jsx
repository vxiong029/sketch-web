import { useState } from 'react'

const ColorPicker = ({ color, setColor }) => {
  return (
    <>
      <input 
        id='color-picker'
        type='color' 
        value={color}
        aria-label='color picker'
        aria-required='true'
        onChange={(e) => setColor(e.target.value)} 
      />
    </>
  )
}

export default ColorPicker
