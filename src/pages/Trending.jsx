// src/pages/Trending.jsx
import React, { useState, useEffect } from 'react';
import { BookmarkIcon, HeartIcon } from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkSolidIcon, HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { fetchTrendingNews } from '../services/api.service';

const Trending = ({ toggleBookmark, toggleFavorite, isBookmarked, isFavorited }) => {
  const [trendingArticles, setTrendingArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTrendingNews();
  }, []);

  const loadTrendingNews = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchTrendingNews();
      const articles = data.articles || data.data || data || [];
      setTrendingArticles(articles);
    } catch (err) {
      console.error('Error fetching trending news:', err);
      setError(err.message || 'Failed to fetch trending news');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600 dark:text-gray-400 flex items-center gap-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          Loading trending news...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-400 rounded-lg">
        <p className="font-semibold">Error:</p>
        <p>{error}</p>
        <button 
          onClick={loadTrendingNews}
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          🔥 Trending News
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Most popular stories right now • {trendingArticles.length} articles
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trendingArticles.length > 0 ? (
          trendingArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={article.imageLink || 'https://via.placeholder.com/400x250/1e293b/ffffff?text=No+Image'}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x250/1e293b/ffffff?text=No+Image';
                  }}
                />
                
                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    onClick={() => toggleBookmark(article)}
                    className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:scale-110 transition-transform"
                  >
                    {isBookmarked(article.id) ? (
                      <BookmarkSolidIcon className="w-5 h-5 text-blue-600" />
                    ) : (
                      <BookmarkIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    )}
                  </button>
                  
                  <button
                    onClick={() => toggleFavorite(article)}
                    className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:scale-110 transition-transform"
                  >
                    {isFavorited(article.id) ? (
                      <HeartSolidIcon className="w-5 h-5 text-red-600" />
                    ) : (
                      <HeartIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded">
                    {article.category || article.section}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {article.date}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {article.title}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">
                  {article.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    📰 {article.source}
                  </span>
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                  >
                    Read More 
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <div className="text-6xl mb-4">📰</div>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">
              No trending articles found
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Trending;