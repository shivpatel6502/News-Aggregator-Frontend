import React, { useState, useEffect } from 'react';
import { bbcNewsData, getAllArticles } from '../data/bbcNewsData';

const NewsCard = ({ article }) => {
  const defaultImage = 'https://via.placeholder.com/400x250/1e293b/ffffff?text=No+Image';
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img 
        src={article.imageLink || defaultImage} 
        alt={article.title}
        className="w-full h-48 object-cover"
        onError={(e) => { e.target.src = defaultImage; }}
      />
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            {article.category || article.section}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {article.date}
          </span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {article.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">
          {article.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            {article.source}
          </span>
          <a 
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Read More →
          </a>
        </div>
      </div>
    </div>
  );
};

const NewsApp = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [wordCount, setWordCount] = useState(0);

  const categories = ['All', 'Top Stories', 'Technology', 'MORE TO EXPLORE'];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    let articles = selectedCategory === 'All' 
      ? getAllArticles() 
      : bbcNewsData[selectedCategory] || [];

    if (searchQuery.trim()) {
      articles = articles.filter(article => 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredArticles(articles);
    
    const totalWords = articles.reduce((count, article) => {
      const words = (article.title + ' ' + article.description).split(/\s+/).length;
      return count + words;
    }, 0);
    setWordCount(totalWords);
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              📰 News Aggregator
            </h1>
            
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
          
          <div className="mt-4">
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="mt-3 flex gap-4 text-sm text-gray-600 dark:text-gray-400">
            <span>📊 Articles: {filteredArticles.length}</span>
            <span>📝 Total Words: {wordCount.toLocaleString()}</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map(article => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No articles found. Try a different search or category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsApp;