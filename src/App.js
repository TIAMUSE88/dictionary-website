import React, { useState } from "react";
import "./App.css";
import Dictionary from "./Dictionary";

function App() {
  const [page, setPage] = useState("home");
  const [resetKey, setResetKey] = useState(0);

  function goHome() {
    setPage("home");
    setResetKey((previousKey) => previousKey + 1);
  }

  return (
    <div className="App">
      <div className="Dictionary-App">
        <header className="WindowFrame-Header">
          <h2 className="App-title">Dictionary</h2>
        </header>

        <div className="Window-Menu">
          <button type="button" className="Window-Menu-Item" onClick={goHome}>
            Home
          </button>
          <button type="button" className="Window-Menu-Item">
            Edit
          </button>

          <button type="button" className="Window-Menu-Item">
            View
          </button>

          <button
            type="button"
            className="Window-Menu-Item"
            onClick={() => setPage("help")}
          >
            Help
          </button>
        </div>

        <div className="Window-Content">
          <Dictionary page={page} resetKey={resetKey} />
        </div>
      </div>
    </div>
  );
}

export default App;
