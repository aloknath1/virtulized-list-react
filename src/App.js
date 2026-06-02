import VirtulizedList from './components/Vitulized-list';
import './App.css';

const LIST = Array.from({ length: 10000 }, (_, index) => index + 1);

function App() {

  return (
    <div className="App">
      <VirtulizedList list={LIST} height={350} width={300} itemHeight={35} />
    </div>
  );
}

export default App;
