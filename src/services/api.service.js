// src/services/api.service.js
import axios from 'axios';

// Base URL for your backend API
const API_BASE_URL = 'https://news-aggregator-dpvh.onrender.com';

// Create axios instance with default config
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // 60 seconds timeout for Render cold starts
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add request interceptor for debugging
axiosInstance.interceptors.request.use(
  (config) => {
    console.log('Making request to:', config.url);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => {
    console.log('Response received:', response.data);
    return response;
  },
  (error) => {
    console.error('Response error:', error);
    if (error.response) {
      console.error('Error data:', error.response.data);
      console.error('Error status:', error.response.status);
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Error message:', error.message);
    }
    return Promise.reject(error);
  }
);

// ==================== EXISTING FEATURES ====================

/**
 * Fetch all news articles
 */
export const fetchNews = async () => {
  try {
    const response = await axiosInstance.get('/api/news');
    return response.data;
  } catch (error) {
    console.error('Error fetching news:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch news');
  }
};

/**
 * Fetch trending news articles
 */
export const fetchTrendingNews = async () => {
  try {
    const response = await axiosInstance.get('/api/news/trending');
    return response.data;
  } catch (error) {
    console.error('Error fetching trending news:', error);
    try {
      const fallbackResponse = await fetchNews();
      const articles = fallbackResponse.articles || fallbackResponse.data || fallbackResponse || [];
      return { articles: articles.slice(0, 10) };
    } catch (fallbackError) {
      throw new Error(error.response?.data?.message || 'Failed to fetch trending news');
    }
  }
};

/**
 * Trigger backend scraping (Web Crawler)
 */
export const startScraping = async () => {
  try {
    const response = await axiosInstance.post('/api/scrape');
    return response.data;
  } catch (error) {
    console.error('Error starting scrape:', error);
    throw new Error(error.response?.data?.message || 'Failed to start scraping');
  }
};

/**
 * Search articles by query (with Page Ranking)
 */
export const searchArticles = async (query) => {
  try {
    const response = await axiosInstance.get(`/api/news/search?q=${encodeURIComponent(query)}`);
    return response.data;
  } catch (error) {
    console.error('Error searching articles:', error);
    throw new Error(error.response?.data?.message || 'Failed to search articles');
  }
};

/**
 * Get articles by category
 */
export const getArticlesByCategory = async (category) => {
  try {
    const response = await axiosInstance.get(`/api/news/category/${category}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching articles by category:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch articles by category');
  }
};

// ==================== NEW REQUIRED FEATURES ====================

/**
 * FEATURE 1: Spell Checking with Edit Distance
 * Checks spelling and provides alternative suggestions
 */
export const spellCheck = async (word) => {
  try {
    const response = await axiosInstance.get(`/api/spell-check?word=${encodeURIComponent(word)}`);
    return response.data;
  } catch (error) {
    console.error('Error in spell check:', error);
    throw new Error(error.response?.data?.message || 'Failed to check spelling');
  }
};

/**
 * FEATURE 2: Word Completion (Autocomplete)
 * Returns word suggestions based on prefix
 */
export const getWordCompletions = async (prefix) => {
  try {
    const response = await axiosInstance.get(`/api/word-completion?prefix=${encodeURIComponent(prefix)}`);
    return response.data;
  } catch (error) {
    console.error('Error getting word completions:', error);
    throw new Error(error.response?.data?.message || 'Failed to get completions');
  }
};

/**
 * FEATURE 3: Frequency Count
 * Shows number of occurrences of a word in a specific URL
 */
export const getWordFrequency = async (word, url = null) => {
  try {
    let endpoint = `/api/frequency?word=${encodeURIComponent(word)}`;
    if (url) {
      endpoint += `&url=${encodeURIComponent(url)}`;
    }
    const response = await axiosInstance.get(endpoint);
    return response.data;
  } catch (error) {
    console.error('Error getting word frequency:', error);
    throw new Error(error.response?.data?.message || 'Failed to get frequency');
  }
};

/**
 * FEATURE 4: Search Frequency/History
 * Shows words that have been searched and how many times
 */
export const getSearchHistory = async () => {
  try {
    const response = await axiosInstance.get('/api/search-history');
    return response.data;
  } catch (error) {
    console.error('Error fetching search history:', error);
    throw new Error(error.response?.data?.message || 'Failed to fetch search history');
  }
};

/**
 * FEATURE 5: Page Ranking with Score
 * Returns search results with ranking scores
 */
export const searchWithRanking = async (query) => {
  try {
    const response = await axiosInstance.get(`/api/news/search?q=${encodeURIComponent(query)}&ranked=true`);
    return response.data;
  } catch (error) {
    console.error('Error searching with ranking:', error);
    throw new Error(error.response?.data?.message || 'Failed to search with ranking');
  }
};

/**
 * FEATURE 6: Inverted Indexing
 * Get inverted index for quick searches
 */
export const getInvertedIndex = async (word) => {
  try {
    const response = await axiosInstance.get(`/api/inverted-index?word=${encodeURIComponent(word)}`);
    return response.data;
  } catch (error) {
    console.error('Error getting inverted index:', error);
    throw new Error(error.response?.data?.message || 'Failed to get inverted index');
  }
};

/**
 * FEATURE 7: Pattern Matching using Regular Expressions
 * Find patterns in articles using regex
 */
export const findPatterns = async (pattern, searchIn = 'articles') => {
  try {
    const response = await axiosInstance.post('/api/find-patterns', {
      pattern,
      searchIn
    });
    return response.data;
  } catch (error) {
    console.error('Error finding patterns:', error);
    throw new Error(error.response?.data?.message || 'Failed to find patterns');
  }
};

/**
 * FEATURE 8: Data Validation using Regular Expressions
 * Validate user input (email, URL, etc.)
 */
export const validateInput = async (input, validationType) => {
  try {
    const response = await axiosInstance.post('/api/validate', {
      input,
      validationType
    });
    return response.data;
  } catch (error) {
    console.error('Error validating input:', error);
    throw new Error(error.response?.data?.message || 'Failed to validate input');
  }
};

/**
 * Health check endpoint
 */
export const checkHealth = async () => {
  try {
    const response = await axiosInstance.get('/health');
    return response.data;
  } catch (error) {
    console.error('Error checking health:', error);
    throw new Error('API health check failed');
  }
};

export default axiosInstance;