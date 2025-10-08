
import colors from "./data/data"
import ColorBoxesContainer from './Components/ColorBoxesContainer';
import ColorBox from './Components/ColorBox';
import './App.css';
export default function App() {
  return (
    <div className="App">
      <h1>Lab 3 / 5*5 color grid</h1>
      <ColorBoxesContainer colors={colors}/>
      <p className="hint">Click any square to  change its color randomly</p>
    </div>
  );
}
