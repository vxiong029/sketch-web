import { useState } from 'react'

const ColorPicker = ({ color, setColor }) => {
  return (
    <>
      <input 
        id='color-picker'
        type='color' 
        value={color}
        onChange={(e) => setColor(e.target.value)} 
      />
    </>
  )
}

export default ColorPicker
