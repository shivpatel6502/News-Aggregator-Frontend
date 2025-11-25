// src/pages/Home.jsx - PROFESSIONAL DESIGN
import React, { useState } from "react";
import NewsArticleCard from "../Components/NewsCard";
import SearchBar from "../Components/SearchBar";
import FrequencyCounter from "../Components/FrequencyCounter";
import SearchHistory from "../Components/SearchHistory";
import PageRanking from "../Components/PageRanking";
// At the top of Home.jsx
import SpellChecker from "../Components/SpellChecker";


{[
  { id: "frequency", label: "📊 Word Frequency", color: "#3b82f6" },
  { id: "history", label: "📜 Search History", color: "#8b5cf6" },
  { id: "ranking", label: "🏆 Page Ranking", color: "#ec4899" },
  { id: "spellcheck", label: "🔤 Spell Checker", color: "#10b981" }
].map(feature => (
  <button
    key={feature.id}
    onClick={() => setActiveFeature(feature.id)}
    className={`px-4 py-2 rounded-md font-medium ${
      activeFeature === feature.id
        ? "text-white"
        : "text-gray-700 dark:text-gray-300"
    }`}
    style={{
      backgroundColor:
        activeFeature === feature.id ? feature.color : "transparent",
      border: `2px solid ${feature.color}`
    }}
  >
    {feature.label}
  </button>
))}



// In Home.jsx, update the PageRanking line:
{activeFeature === "ranking" && (
  <PageRanking articles={filteredArticles} searchQuery={searchQuery} />
)}

export default function Home({
  handleSearch,
  filteredArticles,
  loading,
  onScrape,
  toggleBookmark,
  toggleFavorite,
  isBookmarked,
  isFavorited,
}) {
  const [showFeatures, setShowFeatures] = useState(false);
  const [activeFeature, setActiveFeature] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div style={{ 
      maxWidth: "1400px", 
      margin: "0 auto", 
      padding: "1.5rem 2rem 2rem",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    }}>
      
      {/* Search Bar - Full Width Professional */}
      <div style={{ marginBottom: "2.5rem" }}>
        <SearchBar 
          onSearch={(query) => {
            setSearchQuery(query);
            handleSearch(query);
          }} 
        />
      </div>

      {/* Action Buttons */}
      <div style={{ 
        display: "flex", 
        gap: "1rem", 
        marginBottom: "2rem",
        flexWrap: "wrap",
        justifyContent: "center"
      }}>
        <button
          onClick={() => setShowFeatures(!showFeatures)}
          style={{
            padding: "0.875rem 1.75rem",
            background: showFeatures 
              ? "linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)"
              : "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontWeight: "600",
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 4px 6px rgba(37, 99, 235, 0.2)",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 12px rgba(37, 99, 235, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 6px rgba(37, 99, 235, 0.2)";
          }}
        >
          {showFeatures ? "🔽 Hide Advanced Features" : "🚀 Show Advanced Features"}
        </button>

        <button
          onClick={onScrape}
          disabled={loading}
          style={{
            padding: "0.875rem 1.75rem",
            background: loading 
              ? "#9ca3af"
              : "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontWeight: "600",
            fontSize: "1rem",
            cursor: loading ? "not-allowed" : "pointer",
            boxShadow: "0 4px 6px rgba(16, 185, 129, 0.2)",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 6px 12px rgba(16, 185, 129, 0.3)";
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 6px rgba(16, 185, 129, 0.2)";
          }}
        >
          {loading ? "⏳ Refreshing..." : "🔄 Refresh News"}
        </button>
      </div>

      {/* Advanced Features Panel */}
      {showFeatures && (
        <div style={{
          background: "white",
          padding: "2rem",
          borderRadius: "16px",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
          marginBottom: "3rem",
          border: "1px solid #e5e7eb"
        }}>
          <h2 style={{ 
            marginBottom: "1.5rem", 
            fontSize: "1.75rem",
            fontWeight: "700",
            color: "#1f2937"
          }}>
            🎯 Advanced Features
          </h2>
          
          {/* Feature Tabs */}
          <div style={{ 
            display: "flex", 
            gap: "0.75rem", 
            marginBottom: "2rem",
            flexWrap: "wrap",
            borderBottom: "2px solid #e5e7eb",
            paddingBottom: "1rem"
          }}>
            {[
              { id: "frequency", label: "📊 Word Frequency", color: "#3b82f6" },
              { id: "history", label: "📜 Search History", color: "#8b5cf6" },
              { id: "ranking", label: "🏆 Page Ranking", color: "#ec4899" }
            ].map(feature => (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(activeFeature === feature.id ? null : feature.id)}
                style={{
                  padding: "0.875rem 1.5rem",
                  backgroundColor: activeFeature === feature.id ? feature.color : "#f3f4f6",
                  color: activeFeature === feature.id ? "white" : "#1f2937",
                  border: activeFeature === feature.id ? "none" : "2px solid #e5e7eb",
                  borderRadius: "10px",
                  fontWeight: "600",
                  fontSize: "0.95rem",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: activeFeature === feature.id 
                    ? "0 4px 6px rgba(0, 0, 0, 0.1)" 
                    : "none"
                }}
                onMouseEnter={(e) => {
                  if (activeFeature !== feature.id) {
                    e.target.style.backgroundColor = "#e5e7eb";
                    e.target.style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeFeature !== feature.id) {
                    e.target.style.backgroundColor = "#f3f4f6";
                    e.target.style.transform = "translateY(0)";
                  }
                }}
              >
                {feature.label}
              </button>
            ))}
          </div>

          {/* Feature Content */}
          <div style={{
            minHeight: "200px",
            padding: "1rem",
            backgroundColor: "#f9fafb",
            borderRadius: "12px"
          }}>
            {!activeFeature && (
              <div style={{
                textAlign: "center",
                padding: "3rem",
                color: "#6b7280"
              }}>
                <p style={{ fontSize: "1.125rem" }}>
                  👆 Select a feature above to get started
                </p>
              </div>
            )}
            {activeFeature === "frequency" && <FrequencyCounter articles={filteredArticles} />}
            {activeFeature === "history" && <SearchHistory />}
            {activeFeature === "ranking" && <PageRanking />}
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div style={{
          textAlign: "center",
          padding: "4rem 2rem",
          backgroundColor: "white",
          borderRadius: "16px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)"
        }}>
          <div style={{
            width: "60px",
            height: "60px",
            border: "4px solid #e5e7eb",
            borderTopColor: "#2563eb",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 1.5rem"
          }}></div>
          <p style={{ 
            fontSize: "1.125rem", 
            color: "#6b7280",
            fontWeight: "500"
          }}>
            Loading amazing news for you...
          </p>
        </div>
      )}

      {/* Articles Section */}
      {!loading && filteredArticles && filteredArticles.length > 0 && (
        <div>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.5rem",
            paddingBottom: "1rem",
            borderBottom: "2px solid #e5e7eb"
          }}>
            <h2 style={{
              fontSize: "1.75rem",
              fontWeight: "700",
              color: "#1f2937"
            }}>
              {searchQuery 
                ? `🔍 Results for "${searchQuery}" (${filteredArticles.length})` 
                : `📰 Latest News (${filteredArticles.length})`}
            </h2>
          </div>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1.5rem"
          }}>
            {filteredArticles.map((article, index) => (
              <NewsArticleCard
                key={article._id || article.id || index}
                article={article}
                rank={index + 1}
                toggleBookmark={toggleBookmark}
                toggleFavorite={toggleFavorite}
                isBookmarked={isBookmarked(article._id || article.id)}
                isFavorited={isFavorited(article._id || article.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {!loading && filteredArticles && filteredArticles.length === 0 && (
        <div style={{
          textAlign: "center",
          padding: "4rem 2rem",
          backgroundColor: "white",
          borderRadius: "16px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)"
        }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>📭</div>
          <h3 style={{ 
            fontSize: "1.5rem", 
            color: "#1f2937",
            marginBottom: "0.5rem",
            fontWeight: "700"
          }}>
            No articles found
          </h3>
          <p style={{ color: "#6b7280", fontSize: "1rem" }}>
            {searchQuery 
              ? `Try a different search term or refresh the news` 
              : `Click "Refresh News" to load articles`}
          </p>
        </div>
      )}

      {/* Add keyframe animation */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}