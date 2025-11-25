// src/Components/SearchBar.jsx - FIXED VERSION
import React, { useState, useRef } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [spellResult, setSpellResult] = useState(null);
  const [showSpellCheck, setShowSpellCheck] = useState(false);
  const dropdownRef = useRef(null);

  // Common news-related words for autocomplete
  const commonWords = [
    "technology", "business", "climate", "market", "announcement",
    "economic", "global", "industry", "innovation", "summit",
    "politics", "sports", "entertainment", "health", "science",
    "education", "finance", "environment", "breaking", "latest",
    "election", "government", "international", "national", "local" ,"Trump","Biden"
  ];

  // Simple spell checker using edit distance
  const calculateEditDistance = (word1, word2) => {
    const len1 = word1.length;
    const len2 = word2.length;
    const dp = Array(len1 + 1).fill(null).map(() => Array(len2 + 1).fill(0));

    for (let i = 0; i <= len1; i++) dp[i][0] = i;
    for (let j = 0; j <= len2; j++) dp[0][j] = j;

    for (let i = 1; i <= len1; i++) {
      for (let j = 1; j <= len2; j++) {
        if (word1[i - 1] === word2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
        } else {
          dp[i][j] = Math.min(
            dp[i - 1][j] + 1,
            dp[i][j - 1] + 1,
            dp[i - 1][j - 1] + 1
          );
        }
      }
    }
    return dp[len1][len2];
  };

  // Handle input change for autocomplete
  const handleInputChange = (value) => {
    setQuery(value);
    
    if (value.length > 2) {
      const matches = commonWords.filter(word => 
        word.toLowerCase().startsWith(value.toLowerCase())
      ).slice(0, 5);
      setSuggestions(matches);
      setShowSuggestions(matches.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };

  // Handle search submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      setShowSpellCheck(false);
      onSearch(query.trim());
      
      // Save to localStorage search history
      const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
      if (!history.includes(query.trim())) {
        const newHistory = [query.trim(), ...history].slice(0, 10);
        localStorage.setItem('searchHistory', JSON.stringify(newHistory));
      }
    }
  };

  // Handle spell check
  const handleSpellCheck = () => {
    if (!query.trim()) return;

    const words = query.trim().toLowerCase().split(/\s+/);
    const corrections = [];

    words.forEach(word => {
      if (!commonWords.includes(word)) {
        // Find closest matches
        const matches = commonWords
          .map(dictWord => ({
            word: dictWord,
            distance: calculateEditDistance(word, dictWord)
          }))
          .filter(m => m.distance <= 2)
          .sort((a, b) => a.distance - b.distance)
          .slice(0, 3);

        if (matches.length > 0) {
          corrections.push({
            original: word,
            suggestions: matches
          });
        }
      }
    });

    if (corrections.length === 0) {
      setSpellResult({ isCorrect: true });
    } else {
      setSpellResult({ isCorrect: false, corrections });
    }
    setShowSpellCheck(true);
  };

  const selectSuggestion = (suggestion) => {
    setQuery(suggestion);
    setShowSuggestions(false);
  };

  const selectSpellSuggestion = (suggestion) => {
    setQuery(suggestion);
    setShowSpellCheck(false);
    setSpellResult(null);
  };

  return (
    <div style={{ position: "relative" }} ref={dropdownRef}>
      {/* Search Form */}
      <form onSubmit={handleSubmit} style={{
        display: "grid",
        gridTemplateColumns: "1fr auto auto",
        gap: "0.75rem",
        padding: "1.5rem",
        backgroundColor: "white",
        borderRadius: "16px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.07)",
        border: "1px solid #e5e7eb"
      }}>
        {/* Search Input */}
        <input
          type="text"
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="Search news articles..."
          style={{
            width: "100%",
            padding: "1rem 1.25rem",
            border: "2px solid #e5e7eb",
            borderRadius: "12px",
            fontSize: "1rem",
            outline: "none",
            backgroundColor: "#f9fafb"
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#2563eb";
            e.target.style.backgroundColor = "white";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#e5e7eb";
            e.target.style.backgroundColor = "#f9fafb";
          }}
        />

        {/* Search Button */}
        <button 
          type="submit"
          style={{
            padding: "1rem 2rem",
            background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontWeight: "600",
            cursor: "pointer",
            whiteSpace: "nowrap"
          }}
        >
          🔍 Search
        </button>

        {/* Spell Check Button */}
        <button
          type="button"
          onClick={handleSpellCheck}
          disabled={!query.trim()}
          style={{
            padding: "1rem 1.75rem",
            background: !query.trim() 
              ? "#e5e7eb" 
              : "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
            color: !query.trim() ? "#9ca3af" : "white",
            border: "none",
            borderRadius: "12px",
            fontWeight: "600",
            cursor: !query.trim() ? "not-allowed" : "pointer",
            whiteSpace: "nowrap"
          }}
        >
          ✓ Spell Check
        </button>
      </form>

      {/* Autocomplete Suggestions */}
      {showSuggestions && suggestions.length > 0 && (
        <div style={{
          position: "absolute",
          top: "100%",
          left: "1.5rem",
          right: "1.5rem",
          marginTop: "0.5rem",
          backgroundColor: "white",
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
          boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
          zIndex: 50,
          maxHeight: "300px",
          overflowY: "auto"
        }}>
          <div style={{
            padding: "0.75rem 1rem",
            backgroundColor: "#f9fafb",
            borderBottom: "1px solid #e5e7eb",
            fontWeight: "600",
            fontSize: "0.875rem",
            color: "#6b7280"
          }}>
            💡 Suggestions
          </div>
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              onClick={() => selectSuggestion(suggestion)}
              style={{
                padding: "0.875rem 1.25rem",
                cursor: "pointer",
                borderBottom: index < suggestions.length - 1 ? "1px solid #f3f4f6" : "none"
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = "#f0f9ff"}
              onMouseLeave={(e) => e.target.style.backgroundColor = "white"}
            >
              <span style={{ fontWeight: "700", color: "#2563eb" }}>
                {query}
              </span>
              <span style={{ color: "#1f2937" }}>
                {suggestion.substring(query.length)}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Spell Check Results */}
      {showSpellCheck && spellResult && (
        <div style={{
          position: "absolute",
          top: "100%",
          left: "1.5rem",
          right: "1.5rem",
          marginTop: "0.5rem",
          padding: "1.25rem",
          backgroundColor: spellResult.isCorrect ? "#d1fae5" : "#fef3c7",
          border: `2px solid ${spellResult.isCorrect ? "#10b981" : "#f59e0b"}`,
          borderRadius: "12px",
          boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
          zIndex: 50
        }}>
          {spellResult.isCorrect ? (
            <div style={{ color: "#059669", fontWeight: "600" }}>
              ✅ "{query}" appears to be spelled correctly
            </div>
          ) : (
            <div>
              <div style={{ color: "#92400e", fontWeight: "700", marginBottom: "1rem" }}>
                ⚠️ Possible spelling errors detected
              </div>
              {spellResult.corrections.map((correction, idx) => (
                <div key={idx} style={{ marginBottom: "1rem" }}>
                  <div style={{ fontSize: "0.875rem", color: "#78350f", marginBottom: "0.5rem" }}>
                    Did you mean instead of "<strong>{correction.original}</strong>":
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {correction.suggestions.map((sug, sidx) => (
                      <button
                        key={sidx}
                        onClick={() => selectSpellSuggestion(sug.word)}
                        style={{
                          padding: "0.5rem 1rem",
                          backgroundColor: "white",
                          border: "2px solid #f59e0b",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontWeight: "600",
                          color: "#92400e"
                        }}
                      >
                        {sug.word} (distance: {sug.distance})
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}