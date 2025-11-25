// src/Components/FrequencyCounter.jsx - FIXED
import React, { useState } from "react";

export default function FrequencyCounter({ articles }) {
  const [word, setWord] = useState("");
  const [result, setResult] = useState(null);

  const handleCount = () => {
    if (!word.trim() || !articles || articles.length === 0) {
      setResult({ count: 0, articles: [] });
      return;
    }

    const searchWord = word.trim().toLowerCase();
    const foundArticles = [];
    let totalCount = 0;

    articles.forEach(article => {
      const title = (article.title || article.Title || "").toLowerCase();
      const desc = (article.description || article.Description || "").toLowerCase();
      const content = (article.content || "").toLowerCase();
      
      const text = `${title} ${desc} ${content}`;
      const matches = (text.match(new RegExp(searchWord, 'g')) || []).length;
      
      if (matches > 0) {
        foundArticles.push({
          title: article.title || article.Title,
          url: article.url || article.URL,
          count: matches
        });
        totalCount += matches;
      }
    });

    setResult({ count: totalCount, articles: foundArticles });
  };

  return (
    <div>
      <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem", fontWeight: "700" }}>
        Word Frequency Counter
      </h3>

      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem" }}>
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleCount()}
          placeholder="Enter word to count..."
          style={{
            flex: 1,
            padding: "0.75rem",
            border: "2px solid #e5e7eb",
            borderRadius: "6px",
            fontSize: "1rem"
          }}
        />
        <button
          onClick={handleCount}
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "600",
            cursor: "pointer"
          }}
        >
          Count
        </button>
      </div>

      {result && (
        <div>
          <div style={{
            padding: "1.5rem",
            background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
            color: "white",
            borderRadius: "8px",
            marginBottom: "1rem",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "2.5rem", fontWeight: "700" }}>{result.count}</div>
            <div>Total Occurrences</div>
          </div>

          {result.articles.length > 0 && (
            <div>
              <h4 style={{ marginBottom: "0.75rem", fontWeight: "600" }}>
                Found in {result.articles.length} article(s):
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {result.articles.map((article, idx) => (
                  <div key={idx} style={{
                    padding: "0.75rem",
                    backgroundColor: "#f9fafb",
                    borderRadius: "6px",
                    display: "flex",
                    justifyContent: "space-between"
                  }}>
                    <span style={{ color: "#1f2937" }}>{article.title}</span>
                    <span style={{ fontWeight: "700", color: "#2563eb" }}>
                      {article.count}x
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}