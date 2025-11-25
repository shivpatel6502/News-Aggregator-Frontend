// src/pages/Bookmarks.jsx
import React from 'react';
import { BookmarkIcon, HeartIcon } from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkSolidIcon, HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

const Bookmarks = ({ 
  bookmarkedArticles, 
  toggleBookmark,
  toggleFavorite,
  isBookmarked,
  isFavorited
}) => {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <BookmarkSolidIcon className="w-8 h-8 text-blue-600" />
          Bookmarked Articles
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          You have {bookmarkedArticles.length} bookmarked article{bookmarkedArticles.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Bookmarked Articles Grid */}
      {bookmarkedArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarkedArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Article Image */}
              <div className="relative overflow-hidden">
                <img
                  src={article.imageLink || 'https://via.placeholder.com/400x250/1e293b/ffffff?text=No+Image'}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x250/1e293b/ffffff?text=No+Image';
                  }}
                />
                
                {/* Action Buttons */}
                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    onClick={() => toggleBookmark(article)}
                    className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:scale-110 transition-transform"
                    title="Remove Bookmark"
                  >
                    <BookmarkSolidIcon className="w-5 h-5 text-blue-600" />
                  </button>
                  
                  <button
                    onClick={() => toggleFavorite(article)}
                    className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:scale-110 transition-transform"
                    title={isFavorited(article.id) ? "Remove from Favorites" : "Add to Favorites"}
                  >
                    {isFavorited(article.id) ? (
                      <HeartSolidIcon className="w-5 h-5 text-red-600" />
                    ) : (
                      <HeartIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Article Content */}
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
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <BookmarkIcon className="w-24 h-24 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">
            No bookmarks yet
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Start bookmarking articles to see them here
          </p>
        </div>
      )}
    </div>
  );
};

export default Bookmarks;