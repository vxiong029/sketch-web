import { useStore } from './store';
import ColorPicker from './ColorPicker'

const Toolbar = () => {
  const { color, setColor, lineWidth, setLineWidth, toolMode, setToolMode } = useStore();

  return (
    <div>
      <h2>Fill</h2>
      <ColorPicker color={color} setColor={setColor} />
      <h2>Line Width</h2>
      <input
        id="line-width"
        type="range"
        min="1"
        max="20" 
        value={lineWidth}
        onChange={(e) => setLineWidth(e.target.value)}
      />
      <button onClick={() => setToolMode('draw')}>Draw</button>
      <button onClick={() => setToolMode('line')}>Line</button>
      <button onClick={() => setToolMode('rectangle')}>Rectangle</button>
      <button onClick={() => setToolMode('ellipse')}>Ellipse</button>
      <button onClick={() => setToolMode('text')}>Text</button>
      <button onClick={() => setToolMode('select')}>Select</button>
    </div>
  )
}

export default Toolbar
