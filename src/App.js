// src/App.js - FIXED VERSION
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";

// Pages
import Home from "./pages/Home";
import Trending from "./pages/Trending";
import Bookmarks from "./pages/Bookmarks";
import Favorites from "./pages/Favorites";

// Import API functions
import { fetchNews, startScraping } from "./services/api.service";

export default function App() {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [bookmarkedArticles, setBookmarkedArticles] = useState([]);
  const [favoritedArticles, setFavoritedArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to get article ID (handles different ID field names)
  const getArticleId = (article) => {
    return article._id || article.id || article.ID || 
           (article.Title && article.URL ? `${article.Title}-${article.URL}`.substring(0, 50) : 
           Math.random().toString(36));
  };

  // Add unique IDs to articles if they don't have them
  const normalizeArticles = (articlesList) => {
    return articlesList.map(article => ({
      ...article,
      id: getArticleId(article)
    }));
  };

  // Load bookmarks and favorites from localStorage
  useEffect(() => {
    const savedBookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
    const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setBookmarkedArticles(savedBookmarks);
    setFavoritedArticles(savedFavorites);
  }, []);

  // Load news data from backend API
  const loadNews = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch news with pagination: page=1, limit=100, search='', section='all'
      const data = await fetchNews(1, 100, '', 'all');
      console.log('Fetched news data:', data);
      
      // Handle different possible response structures
      let newsArticles = [];
      if (Array.isArray(data)) {
        newsArticles = data;
      } else if (data.articles) {
        newsArticles = data.articles;
      } else if (data.data) {
        newsArticles = data.data;
      } else {
        newsArticles = [];
      }
      
      // Normalize articles with consistent IDs
      const normalizedArticles = normalizeArticles(newsArticles);
      
      setArticles(normalizedArticles);
      setFilteredArticles(normalizedArticles);
      
      console.log(`Loaded ${normalizedArticles.length} articles`);
    } catch (err) {
      console.error("Error fetching news:", err);
      setError(err.message || "Failed to fetch news. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  // Toggle bookmark
  const toggleBookmark = (article) => {
    const articleId = article.id;
    const isBookmarked = bookmarkedArticles.some((a) => a.id === articleId);
    let updatedBookmarks;

    if (isBookmarked) {
      updatedBookmarks = bookmarkedArticles.filter((a) => a.id !== articleId);
    } else {
      updatedBookmarks = [...bookmarkedArticles, article];
    }

    setBookmarkedArticles(updatedBookmarks);
    localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks));
  };

  // Toggle favorite
  const toggleFavorite = (article) => {
    const articleId = article.id;
    const isFavorited = favoritedArticles.some((a) => a.id === articleId);
    let updatedFavorites;

    if (isFavorited) {
      updatedFavorites = favoritedArticles.filter((a) => a.id !== articleId);
    } else {
      updatedFavorites = [...favoritedArticles, article];
    }

    setFavoritedArticles(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  // Check if article is bookmarked
  const isBookmarked = (articleId) => {
    return bookmarkedArticles.some((a) => a.id === articleId);
  };

  // Check if article is favorited
  const isFavorited = (articleId) => {
    return favoritedArticles.some((a) => a.id === articleId);
  };

  // Trigger backend scraper
  const handleScrape = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log("Triggering BBC crawler...");
      await startScraping();
      // Wait for scraping to complete, then reload
      setTimeout(() => {
        loadNews();
      }, 5000); // Wait 5 seconds
    } catch (err) {
      console.error("Error scraping news:", err);
      setError("Failed to refresh news. Please try again.");
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    if (!query.trim()) {
      setFilteredArticles(articles);
      return;
    }
    
    const queryLower = query.toLowerCase();
    const filtered = articles.filter(
      (article) => {
        const title = (article.title || article.Title || "").toLowerCase();
        const description = (article.description || article.Description || "").toLowerCase();
        const content = (article.content || "").toLowerCase();
        const category = (article.category || article.Section || "").toLowerCase();
        
        return title.includes(queryLower) || 
               description.includes(queryLower) || 
               content.includes(queryLower) ||
               category.includes(queryLower);
      }
    );
    setFilteredArticles(filtered);
  };

  return (
    <Router>
      <div style={{ 
        display: "flex", 
        flexDirection: "column", 
        minHeight: "100vh",
        backgroundColor: "#f9fafb"
      }}>
        {/* Navbar */}
        <Navbar />

        {/* Layout */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          {/* Sidebar */}
          <Sidebar />

          {/* Separator */}
          <div style={{ 
            width: "1px", 
            backgroundColor: "#e5e7eb"
          }} />

          {/* Main Content */}
          <main style={{ 
            flex: 1, 
            overflow: "auto", 
            backgroundColor: "#f9fafb"
          }}>
            {/* Error Message */}
            {error && (
              <div style={{
                margin: "2rem",
                padding: "1.5rem",
                backgroundColor: "#fee2e2",
                border: "2px solid #ef4444",
                borderRadius: "12px",
                color: "#991b1b"
              }}>
                <p style={{ fontWeight: "700", marginBottom: "0.5rem" }}>⚠️ Error:</p>
                <p>{error}</p>
                <button 
                  onClick={loadNews}
                  style={{
                    marginTop: "1rem",
                    padding: "0.75rem 1.5rem",
                    backgroundColor: "#ef4444",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    fontWeight: "600",
                    cursor: "pointer"
                  }}
                >
                  Try Again
                </button>
              </div>
            )}

            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    handleSearch={handleSearch}
                    filteredArticles={filteredArticles}
                    loading={loading}
                    onScrape={handleScrape}
                    toggleBookmark={toggleBookmark}
                    toggleFavorite={toggleFavorite}
                    isBookmarked={isBookmarked}
                    isFavorited={isFavorited}
                  />
                }
              />
              <Route 
                path="/trending" 
                element={
                  <Trending 
                    toggleBookmark={toggleBookmark}
                    toggleFavorite={toggleFavorite}
                    isBookmarked={isBookmarked}
                    isFavorited={isFavorited}
                  />
                } 
              />
              <Route 
                path="/bookmarks" 
                element={
                  <Bookmarks 
                    bookmarkedArticles={bookmarkedArticles}
                    toggleBookmark={toggleBookmark}
                    toggleFavorite={toggleFavorite}
                    isBookmarked={isBookmarked}
                    isFavorited={isFavorited}
                  />
                } 
              />
              <Route 
                path="/favorites" 
                element={
                  <Favorites 
                    favoritedArticles={favoritedArticles}
                    toggleBookmark={toggleBookmark}
                    toggleFavorite={toggleFavorite}
                    isBookmarked={isBookmarked}
                    isFavorited={isFavorited}
                  />
                } 
              />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}