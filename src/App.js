import "./PinkGridLogo.png";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <p>Hello, World!</p>
        <img
          src={require("./PinkGridLogo.png")}
          className="img-fluid brand-logo"
          alt="logo"
        />
      </header>
    </div>
  );
}

export default App;
