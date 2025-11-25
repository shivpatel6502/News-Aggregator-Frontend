// src/Components/NewsArticleCard.jsx - PROFESSIONAL WITH IMAGES
import React, { useState } from "react";

export default function NewsArticleCard({
  article,
  rank,
  toggleBookmark,
  toggleFavorite,
  isBookmarked,
  isFavorited,
}) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  // Get image URL from article (handle different field names)
  const imageUrl = article.urlToImage || article.imageUrl || article.image || article.ImageURL;
  
  // Get article URL
  const articleUrl = article.url || article.URL || article.link;
  
  // Get article title
  const title = article.title || article.Title || "Untitled Article";
  
  // Get article description
  const description = article.description || article.Description || article.content || "";
  
  // Get source
  const source = article.source?.name || article.Source || "Unknown Source";
  
  // Get date
  const publishedAt = article.publishedAt || article.PublishedAt || article.date;

  return (
    <div style={{
      backgroundColor: "white",
      borderRadius: "16px",
      overflow: "hidden",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.07)",
      transition: "all 0.3s ease",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      border: "1px solid #e5e7eb",
      position: "relative"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-8px)";
      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0, 0, 0, 0.15)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.07)";
    }}
    >
      {/* Rank Badge */}
      {rank && (
        <div style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
          color: "white",
          padding: "0.5rem 1rem",
          borderRadius: "20px",
          fontSize: "0.875rem",
          fontWeight: "700",
          zIndex: 10,
          boxShadow: "0 2px 8px rgba(37, 99, 235, 0.3)"
        }}>
          #{rank}
        </div>
      )}

      {/* Image Section */}
      <div style={{
        position: "relative",
        width: "100%",
        height: "200px",
        backgroundColor: "#f3f4f6",
        overflow: "hidden"
      }}>
        {imageUrl && !imageError ? (
          <>
            {imageLoading && (
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.5s infinite"
              }}>
                <span style={{ color: "#9ca3af", fontSize: "0.875rem" }}>Loading...</span>
              </div>
            )}
            <img
              src={imageUrl}
              alt={title}
              onLoad={() => setImageLoading(false)}
              onError={() => {
                setImageError(true);
                setImageLoading(false);
              }}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: imageLoading ? "none" : "block",
                transition: "transform 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "scale(1)";
              }}
            />
          </>
        ) : (
          <div style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white"
          }}>
            <span style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>📰</span>
            <span style={{ fontSize: "0.875rem", fontWeight: "500" }}>No Image Available</span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div style={{
        padding: "1.5rem",
        flex: 1,
        display: "flex",
        flexDirection: "column"
      }}>
        {/* Source & Date */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "0.75rem"
        }}>
          <span style={{
            fontSize: "0.875rem",
            fontWeight: "700",
            color: "#2563eb",
            textTransform: "uppercase",
            letterSpacing: "0.05em"
          }}>
            {source}
          </span>
          {publishedAt && (
            <span style={{
              fontSize: "0.75rem",
              color: "#9ca3af"
            }}>
              {new Date(publishedAt).toLocaleDateString()}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 style={{
          fontSize: "1.125rem",
          fontWeight: "700",
          lineHeight: "1.4",
          color: "#1f2937",
          marginBottom: "0.75rem",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden"
        }}>
          {title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: "0.9375rem",
          color: "#6b7280",
          lineHeight: "1.6",
          marginBottom: "1.25rem",
          flex: 1,
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden"
        }}>
          {description.substring(0, 150)}{description.length > 150 ? "..." : ""}
        </p>

        {/* Action Buttons */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr auto auto",
          gap: "0.75rem",
          marginTop: "auto"
        }}>
          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "0.75rem 1.25rem",
              background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontWeight: "600",
              fontSize: "0.9375rem",
              cursor: "pointer",
              textDecoration: "none",
              textAlign: "center",
              transition: "all 0.3s ease",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 4px 12px rgba(37, 99, 235, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            Read More →
          </a>

          <button
            onClick={() => toggleBookmark(article)}
            style={{
              padding: "0.75rem",
              backgroundColor: isBookmarked ? "#fbbf24" : "#f3f4f6",
              color: isBookmarked ? "white" : "#6b7280",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "1.25rem",
              transition: "all 0.3s ease",
              width: "48px",
              height: "48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.1)";
              e.target.style.backgroundColor = isBookmarked ? "#f59e0b" : "#e5e7eb";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.backgroundColor = isBookmarked ? "#fbbf24" : "#f3f4f6";
            }}
            title={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
          >
            {isBookmarked ? "★" : "☆"}
          </button>

          <button
            onClick={() => toggleFavorite(article)}
            style={{
              padding: "0.75rem",
              backgroundColor: isFavorited ? "#ef4444" : "#f3f4f6",
              color: isFavorited ? "white" : "#6b7280",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "1.25rem",
              transition: "all 0.3s ease",
              width: "48px",
              height: "48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.1)";
              e.target.style.backgroundColor = isFavorited ? "#dc2626" : "#e5e7eb";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.backgroundColor = isFavorited ? "#ef4444" : "#f3f4f6";
            }}
            title={isFavorited ? "Remove Favorite" : "Add to Favorites"}
          >
            {isFavorited ? "❤" : "♡"}
          </button>
        </div>
      </div>

      {/* Shimmer animation */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}