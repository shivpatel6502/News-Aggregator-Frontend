// API Base URL from environment variable
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// API Endpoints
export const API_ENDPOINTS = {
  // News endpoints
  getAllNews: `${API_BASE_URL}/api/news`,
  getNewsByCategory: (category) => `${API_BASE_URL}/api/news/category/${category}`,
  getNewsById: (id) => `${API_BASE_URL}/api/news/${id}`,
  searchNews: `${API_BASE_URL}/api/news/search`,
  
  // Trending endpoints
  getTrending: `${API_BASE_URL}/api/trending`,
  
  // Bookmarks endpoints
  getBookmarks: `${API_BASE_URL}/api/bookmarks`,
  addBookmark: `${API_BASE_URL}/api/bookmarks`,
  removeBookmark: (id) => `${API_BASE_URL}/api/bookmarks/${id}`,
  
  // Favorites endpoints
  getFavorites: `${API_BASE_URL}/api/favorites`,
  addFavorite: `${API_BASE_URL}/api/favorites`,
  removeFavorite: (id) => `${API_BASE_URL}/api/favorites/${id}`,
  
  // User endpoints (if you have authentication)
  login: `${API_BASE_URL}/api/auth/login`,
  register: `${API_BASE_URL}/api/auth/register`,
  logout: `${API_BASE_URL}/api/auth/logout`,
};

// Default headers
export const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};