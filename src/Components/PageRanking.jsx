// src/Components/PageRanking.jsx - FIXED
import React, { useState, useEffect } from "react";

export default function PageRanking({ articles, searchQuery }) {
  const [rankedArticles, setRankedArticles] = useState([]);

  useEffect(() => {
    if (!searchQuery || !articles || articles.length === 0) {
      setRankedArticles([]);
      return;
    }

    // Calculate ranking
    const ranked = articles.map((article) => {
      const searchLower = searchQuery.toLowerCase();
      const title = (article.title || article.Title || "").toLowerCase();
      const desc = (article.description || article.Description || "").toLowerCase();
      
      const titleMatches = (title.match(new RegExp(searchLower, 'g')) || []).length;
      const descMatches = (desc.match(new RegExp(searchLower, 'g')) || []).length;
      
      const totalOccurrences = titleMatches * 3 + descMatches * 2;
      const score = Math.min((totalOccurrences / 10) * 100, 100);

      return {
        ...article,
        occurrences: totalOccurrences,
        score: score.toFixed(1)
      };
    });

    ranked.sort((a, b) => b.occurrences - a.occurrences);
    setRankedArticles(ranked.slice(0, 10));
  }, [articles, searchQuery]);

  if (!searchQuery) {
    return (
      <div style={{ padding: "2rem", textAlign: "center", color: "#6b7280" }}>
        <p>Enter a search query to see page rankings</p>
      </div>
    );
  }

  if (rankedArticles.length === 0) {
    return (
      <div style={{ padding: "2rem", textAlign: "center", color: "#6b7280" }}>
        <p>No articles found for ranking</p>
      </div>
    );
  }

  return (
    <div>
      <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem", fontWeight: "700" }}>
        Page Ranking for "{searchQuery}"
      </h3>

      {/* Ranking List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {rankedArticles.map((article, index) => (
          <div key={index} style={{
            padding: "1rem",
            backgroundColor: "white",
            borderRadius: "8px",
            border: "2px solid #e5e7eb"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{
                minWidth: "40px",
                height: "40px",
                borderRadius: "50%",
                background: index === 0 ? "linear-gradient(135deg, #ffd700, #ffed4e)" :
                           index === 1 ? "linear-gradient(135deg, #c0c0c0, #e8e8e8)" :
                           index === 2 ? "linear-gradient(135deg, #fb923c, #ea580c)" :
                           "linear-gradient(135deg, #2563eb, #0ea5e9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
                color: index <= 1 ? "#1f2937" : "white",
                fontSize: "1.25rem"
              }}>
                {index + 1}
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: "0 0 0.5rem 0", color: "#1f2937", fontWeight: "600" }}>
                  {article.title || article.Title}
                </h4>
                <div style={{ display: "flex", gap: "1rem", fontSize: "0.875rem", color: "#6b7280" }}>
                  <span>Occurrences: <strong>{article.occurrences}</strong></span>
                  <span style={{
                    padding: "0.25rem 0.75rem",
                    backgroundColor: article.score >= 50 ? "#d1fae5" : "#fef3c7",
                    color: article.score >= 50 ? "#16a34a" : "#f59e0b",
                    borderRadius: "12px",
                    fontWeight: "600"
                  }}>
                    Score: {article.score}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}