// src/components/TestConnection.jsx
import React, { useState } from 'react';
import { fetchNews, startScraping, checkHealth } from '../services/api.service';

const TestConnection = () => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const testHealth = async () => {
    setLoading(true);
    try {
      const result = await checkHealth();
      setStatus(`✅ Health Check: ${JSON.stringify(result)}`);
    } catch (error) {
      setStatus(`❌ Health Check Failed: ${error.message}`);
    }
    setLoading(false);
  };

  const testFetchNews = async () => {
    setLoading(true);
    try {
      const result = await fetchNews();
      setStatus(`✅ Fetched ${result.articles?.length || result.data?.length || 0} articles`);
      console.log('News data:', result);
    } catch (error) {
      setStatus(`❌ Fetch News Failed: ${error.message}`);
    }
    setLoading(false);
  };

  const testScraping = async () => {
    setLoading(true);
    try {
      const result = await startScraping();
      setStatus(`✅ Scraping Started: ${JSON.stringify(result)}`);
    } catch (error) {
      setStatus(`❌ Scraping Failed: ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        API Connection Test
      </h2>
      
      <div className="space-y-3 mb-4">
        <button
          onClick={testHealth}
          disabled={loading}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          Test Health Check
        </button>
        
        <button
          onClick={testFetchNews}
          disabled={loading}
          className="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400"
        >
          Test Fetch News
        </button>
        
        <button
          onClick={testScraping}
          disabled={loading}
          className="w-full px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:bg-gray-400"
        >
          Test Scraping
        </button>
      </div>

      {loading && (
        <div className="text-center py-2">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      {status && (
        <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-700">
          <p className="text-sm font-mono text-gray-900 dark:text-white whitespace-pre-wrap">
            {status}
          </p>
        </div>
      )}
    </div>
  );
};

export default TestConnection;