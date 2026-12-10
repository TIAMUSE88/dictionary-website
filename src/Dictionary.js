import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Dictionary.css";
import DictionaryResults from "./DictionaryResults";
import "./DictionaryResults.css";

function Dictionary({ page, resetKey }) {
  const [word, setWord] = useState("");
  const [wordData, setWordData] = useState(null);

  useEffect(() => {
    if (page === "home") {
      setWord("");
      setWordData(null);
    }
  }, [page, resetKey]);

  function handleResponse(response) {
    setWordData(response.data[0]);
  }

  function search(event) {
    event.preventDefault();

    const apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${word.trim()}`;

    axios.get(apiUrl).then(handleResponse);
  }

  function handleChange(event) {
    setWord(event.target.value);
  }

  // HELP SCREEN
  if (page === "help") {
    return (
      <div className="dictionary-container">
        <div className="help-section">
          <h2>Dictionary Help</h2>

          <p className="text-center">
            Welcome to the Dictionary! <br />
            Discover the meanings, pronunciation and uses of English words.
          </p>

          <h3>How to use the dictionary</h3>

          <ol>
            <li>Click Home to access the search screen.</li>
            <li>Enter the word you want to look up.</li>
            <li>Click Search to find its definition.</li>
            <li>Explore the meanings and pronunciation.</li>
          </ol>

          <h3>Understanding your results</h3>

          <h4 className="section-label">Pronunciation</h4>
          <p>Listen to the audio player to hear how a word is pronounced.</p>

          <h4 className="section-label">Phonetics</h4>
          <p>
            Phonetic spelling shows how a word sounds using pronunciation
            symbols.
          </p>

          <div className="speech">
            <h4 className="section-label">Parts of speech</h4>
            <p>These explain how a word is used in a sentence.</p>

            <ul>
              <li>
                <strong>Noun:</strong> A person, place, thing or idea.
              </li>
              <li>
                <strong>Verb:</strong> An action or state of being.
              </li>
              <li>
                <strong>Adjective:</strong> Describes a noun.
              </li>
              <li>
                <strong>Adverb:</strong> Describes a verb, adjective or another
                adverb.
              </li>
            </ul>
          </div>

          <h4 className="section-label">Definitions</h4>
          <p>The meaning of a word.</p>

          <h4 className="section-label">Synonyms</h4>
          <p>Words with similar meanings.</p>

          <h4 className="section-label">Antonyms</h4>
          <p>Words with opposite meanings.</p>
        </div>
      </div>
    );
  }

  // SEARCH RESULTS
  if (wordData) {
    return (
      <div className="dictionary-container">
        <DictionaryResults wordData={wordData} />
      </div>
    );
  }

  // HOME / SEARCH SCREEN
  return (
    <div className="dictionary-container">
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
    </div>
  );
}

export default Dictionary;
