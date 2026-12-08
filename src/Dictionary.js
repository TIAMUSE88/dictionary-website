import React, { useState } from "react";
import axios from "axios";
import "./Dictionary.css";
import DictionaryResults from "./DictionaryResults";
import "./DictionaryResults.css";

function Dictionary() {
  const [word, setWord] = useState("");
  const [wordData, setWordData] = useState(null);

  function handleResponse(response) {
    // Handle the API response here
    setWordData(response.data[0]);

    return <p>Searching for the definition of "{word}"...</p>;
  }

  function search(event) {
    event.preventDefault();
    // Perform search logic here

    let apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    axios.get(apiUrl).then(handleResponse);
  }

  function handleChange(event) {
    setWord(event.target.value);
  }

  return (
    <div className="dictionary-container">
      {wordData ? (
        <DictionaryResults wordData={wordData} />
      ) : (
        <>
          <p className="search-prompt">What's the word of today?</p>

          <form onSubmit={search}>
            <input
              type="search"
              value={word}
              onChange={handleChange}
              placeholder="Search for a word..."
              className="search-input"
            />

            <button type="submit" className="search-button">
              Search
            </button>
          </form>
        </>
      )}
    </div>
  );
}
export default Dictionary;
