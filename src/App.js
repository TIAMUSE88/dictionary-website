import "./PinkGridLogo.png";
import "./App.css";
import Dictionary from "./Dictionary";

function App() {
  return (
    <div className="App">
      <div className="Dictionary-App">
        <header className="WindowFrame-Header">
          <h2 className="App-title">Dictionary</h2>
        </header>
        <div className="Window-Menu">
          <p className="Window-Menu-Item">File</p>
          <p className="Window-Menu-Item">Edit</p>
          <p className="Window-Menu-Item">View</p>
          <p className="Window-Menu-Item">Help</p>
        </div>
        <div className="Window-Content">
          <Dictionary />
        </div>
      </div>
    </div>
  );
}

export default App;
