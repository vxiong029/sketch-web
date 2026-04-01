import { useState } from 'react';
import { useStore } from './utilities/store';
import ColorPicker from './ColorPicker'
import CollapsibleItem from './CollapsibleItem';
import LineWidth from './LineWidth';
import createButton from './utilities/createButton';

const Toolbar = () => {
  const { color, setColor, lineWidth, setLineWidth, toolMode, setToolMode } = useStore();
  const items = [
    {
      id: 'color',
      label: 'Color',
      component: <ColorPicker color={color} setColor={setColor} />
    },
    {
      id: 'lineWidth',
      label: 'Line Width',
      component: <LineWidth lineWidth={lineWidth} setLineWidth={setLineWidth} />
    },
    {
      id: 'paint',
      label: 'Paint',
      component: createButton('🖌️', () => setToolMode('draw'))
    },
    {
      id: 'line',
      label: 'Line',
      component: createButton('🖋️', () => setToolMode('line'))
    },
    {
      id: 'square',
      label: 'Square',
      component: createButton('⬛️', () => setToolMode('rectangle'))
    },
    {
      id: 'ellipse',
      label: 'Ellipse',
      component: createButton('⭕', () => setToolMode('ellipse'))
    },
    {
      id: 'text',
      label: 'Text',
      component: createButton('🔤', () => setToolMode('text'))
    },
    {
      id: 'select',
      label: 'Select',
      component: createButton('👆', () => setToolMode('select'))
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




