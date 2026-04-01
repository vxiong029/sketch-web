import { useState } from 'react';
import './CollapsibleItem.css'

export const CollapsibleItem = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className='collapsible-item'>
      <div className='item-title'>{title} <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? '-' : '+'}</button></div>
      <div className='item-content'>{isOpen ? children : null}</div>
    </div>
  )
}
export default CollapsibleItem;
