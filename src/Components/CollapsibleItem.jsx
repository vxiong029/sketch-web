import { useState } from 'react';
import './CollapsibleItem.css'

export const CollapsibleItem = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className='collapsible-item'>
      <div className='item'>{title} <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? '-' : '+'}</button></div>
      {isOpen ? children : null}
    </div>
  )
}
export default CollapsibleItem;
