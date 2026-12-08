import React, { useState } from "react";
import "./Dictionary.css";

function Dictionary() {
  const [word, setWord] = useState("");

  function search(event) {
    event.preventDefault();
    alert(`Searching for the definition of "${word}"...`);
    // Perform search logic here
  }

  function handleChange(event) {
    setWord(event.target.value);
  }

  return (
    <div className="dictionary-container">
      <p className="search-prompt">What's the word of today?</p>

      <form onSubmit={search}>
        <input
          type="search"
          onChange={handleChange}
          placeholder="Search for a word..."
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
    </div>
  );
}
export default Dictionary;
