import { useState } from 'react';
import { useStore } from './utilities/store';
import ColorPicker from './ColorPicker'
import CollapsibleItem from './CollapsibleItem';
import createButton from './utilities/createButton';

const Toolbar = () => {
  const { color, setColor, lineWidth, setLineWidth, toolMode, setToolMode } = useStore();
  const items = [
    {
      id: 'color',
      label: 'Fill',
      component: <ColorPicker color={color} setColor={setColor} />
    },
    {
      id: 'lineWidth',
      label: 'Line Width',
      component: <input aria-label="Line Width" aria-required="true" type="range" min="1" max="20" value={lineWidth} onChange={(e) => setLineWidth(e.target.value)} />
    },
    {
      id: 'draw',
      label: 'Draw',
      component: createButton('Draw', () => setToolMode('draw'))
    },
    {
      id: 'line',
      label: 'Line',
      component: createButton('Line', () => setToolMode('line'))
    },
    {
      id: 'rectangle',
      label: 'Rectangle',
      component: createButton('Rectangle', () => setToolMode('rectangle'))
    },
    {
      id: 'ellipse',
      label: 'Ellipse',
      component: createButton('Ellipse', () => setToolMode('ellipse'))
    },
    {
      id: 'text',
      label: 'Text',
      component: createButton('Text', () => setToolMode('text'))
    },
    {
      id: 'select',
      label: 'Select',
      component: createButton('Select', () => setToolMode('select'))
    },
  ];

  return (
    <div>
      {items.map(item => (
        <CollapsibleItem key={item.id} title={item.label}>
          {item.component}
        </CollapsibleItem>
      ))}
    </div>
  )
}

export default Toolbar




