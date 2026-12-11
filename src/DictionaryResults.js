import React from "react";
import "./DictionaryResults.css";

function DictionaryResults({ wordData }) {
  if (!wordData) {
    return null;
  }

  const phonetic = wordData.phonetics?.find((item) => item.text);

  const audio = wordData.phonetics?.find(
    (item) => item.audio && item.audio.trim() !== "",
  );

  const audioUrl = audio?.audio
    ? audio.audio.startsWith("//")
      ? `https:${audio.audio}`
      : audio.audio
    : null;

  return (
    <div className="dictionary-results">
      {/* Word heading */}
      <div className="word-header">
        <h2 className="word">{wordData.word}</h2>

        <p className="phonetic">{wordData.phonetic || phonetic?.text}</p>

        {audioUrl && (
          <audio controls preload="none">
            <source src={audioUrl} type="audio/mpeg" />
            Your browser does not support audio playback.
          </audio>
        )}
      </div>

      {/* Meanings */}
      <div className="word-meanings">
        {wordData.meanings?.map((meaning, index) => (
          <div className="meaning-section" key={index}>
            <h3 className="part-of-speech">{meaning.partOfSpeech}</h3>

            {/* Definitions */}
            <div className="definitions">
              {meaning.definitions?.slice(0, 3).map((item, definitionIndex) => (
                <p className="definition" key={definitionIndex}>
                  {definitionIndex + 1}. {item.definition}
                </p>
              ))}
            </div>

            {/* Synonyms and antonyms */}
            <div className="word-relations">
              {meaning.synonyms?.length > 0 && (
                <p className="synonyms">
                  <span className="section-label">Synonyms:</span>{" "}
                  {meaning.synonyms.join(", ")}
                </p>
              )}

              {meaning.antonyms?.length > 0 && (
                <p className="antonyms">
                  <span className="section-label">Antonyms:</span>{" "}
                  {meaning.antonyms.join(", ")}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DictionaryResults;
