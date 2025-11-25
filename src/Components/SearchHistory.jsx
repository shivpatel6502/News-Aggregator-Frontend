// src/Components/SearchHistory.jsx - FIXED
import React, { useState, useEffect } from "react";

export default function SearchHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const saved = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    // Create frequency map
    const frequencyMap = {};
    saved.forEach(query => {
      frequencyMap[query] = (frequencyMap[query] || 0) + 1;
    });
    
    const historyWithFreq = Object.entries(frequencyMap).map(([query, count]) => ({
      query,
      count,
      lastSearched: new Date().toISOString()
    }));
    
    setHistory(historyWithFreq);
  };

  const clearHistory = () => {
    localStorage.removeItem('searchHistory');
    setHistory([]);
  };

  const getTotalSearches = () => {
    return history.reduce((sum, item) => sum + item.count, 0);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
        <h3 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Search History</h3>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#fee2e2",
              color: "#dc2626",
              border: "none",
              borderRadius: "6px",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            Clear All
          </button>
        )}
      </div>

      {history.length > 0 ? (
        <>
          {/* Stats */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1rem",
            marginBottom: "1.5rem"
          }}>
            <div style={{
              background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
              color: "white",
              padding: "1.5rem",
              borderRadius: "8px",
              textAlign: "center"
            }}>
              <div style={{ fontSize: "2rem", fontWeight: "700" }}>{history.length}</div>
              <div style={{ fontSize: "0.875rem" }}>Unique Searches</div>
            </div>
            <div style={{
              background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
              color: "white",
              padding: "1.5rem",
              borderRadius: "8px",
              textAlign: "center"
            }}>
              <div style={{ fontSize: "2rem", fontWeight: "700" }}>{getTotalSearches()}</div>
              <div style={{ fontSize: "0.875rem" }}>Total Searches</div>
            </div>
          </div>

          {/* History List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {history.sort((a, b) => b.count - a.count).map((item, index) => (
              <div key={index} style={{
                padding: "1rem",
                backgroundColor: "white",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: "700", color: "#2563eb", fontSize: "1.5rem" }}>
                    #{index + 1}
                  </span>
                  <span style={{ fontWeight: "600", fontSize: "1.125rem", color: "#1f2937" }}>
                    {item.query}
                  </span>
                  <span style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                    {item.count} time(s)
                  </span>
                </div>
                <div style={{
                  width: "100%",
                  height: "6px",
                  backgroundColor: "#e5e7eb",
                  borderRadius: "3px",
                  overflow: "hidden"
                }}>
                  <div style={{
                    width: `${(item.count / Math.max(...history.map(h => h.count))) * 100}%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #2563eb, #0ea5e9)"
                  }} />
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "3rem", color: "#6b7280" }}>
          <p>No search history yet. Start searching!</p>
        </div>
      )}
    </div>
  );
}