// src/Components/SpellChecker.jsx - STANDALONE SPELL CHECKER
import React, { useState } from 'react';

export default function SpellChecker() {
  const [word, setWord] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Dictionary of common words
  const dictionary = [
    'technology', 'business', 'climate', 'market', 'announcement',
    'economic', 'global', 'industry', 'innovation', 'summit',
    'politics', 'sports', 'entertainment', 'health', 'science',
    'education', 'finance', 'environment', 'breaking', 'latest',
    'election', 'government', 'international', 'national', 'local',
    'news', 'article', 'report', 'story', 'update', 'analysis',
    'world', 'country', 'president', 'minister', 'leader',
    'company', 'corporation', 'stock', 'trade', 'economy',
    'research', 'study', 'discover', 'develop', 'create'
  ];

  // Levenshtein Distance Algorithm
  const calculateEditDistance = (word1, word2) => {
    const len1 = word1.length;
    const len2 = word2.length;
    const dp = Array(len1 + 1).fill(null).map(() => Array(len2 + 1).fill(0));

    for (let i = 0; i <= len1; i++) dp[i][0] = i;
    for (let j = 0; j <= len2; j++) dp[0][j] = j;

    for (let i = 1; i <= len1; i++) {
      for (let j = 1; j <= len2; j++) {
        if (word1[i - 1] === word2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
        } else {
          dp[i][j] = Math.min(
            dp[i - 1][j] + 1,      // deletion
            dp[i][j - 1] + 1,      // insertion
            dp[i - 1][j - 1] + 1   // substitution
          );
        }
      }
    }
    return dp[len1][len2];
  };

  const handleCheck = () => {
    if (!word.trim()) {
      setResult({ error: 'Please enter a word to check' });
      return;
    }

    setLoading(true);
    
    // Simulate processing time
    setTimeout(() => {
      const wordLower = word.trim().toLowerCase();
      
      // Check if word exists in dictionary
      if (dictionary.includes(wordLower)) {
        setResult({ 
          isCorrect: true,
          message: `"${word}" is spelled correctly!` 
        });
      } else {
        // Find suggestions using edit distance
        const suggestions = dictionary
          .map(dictWord => ({
            word: dictWord,
            distance: calculateEditDistance(wordLower, dictWord),
            confidence: 1 / (1 + calculateEditDistance(wordLower, dictWord))
          }))
          .filter(s => s.distance <= 3)  // Only suggest words within edit distance of 3
          .sort((a, b) => a.distance - b.distance)
          .slice(0, 5);  // Top 5 suggestions

        if (suggestions.length > 0) {
          setResult({
            isCorrect: false,
            message: `"${word}" may be misspelled`,
            suggestions
          });
        } else {
          setResult({
            isCorrect: false,
            message: `No suggestions found for "${word}"`,
            suggestions: []
          });
        }
      }
      
      setLoading(false);
    }, 300);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleCheck();
    }
  };

  const selectSuggestion = (suggestion) => {
    setWord(suggestion);
    setResult(null);
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h3 style={{ 
        fontSize: '1.25rem', 
        fontWeight: '700', 
        marginBottom: '1rem',
        color: '#1f2937'
      }}>
        🔤 Spell Checker
      </h3>
      
      <p style={{ 
        color: '#6b7280', 
        marginBottom: '1rem',
        fontSize: '0.875rem'
      }}>
        Check spelling using Levenshtein Edit Distance algorithm
      </p>

      {/* Input Section */}
      <div style={{ 
        display: 'flex', 
        gap: '0.75rem', 
        marginBottom: '1.5rem' 
      }}>
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter a word to check..."
          style={{
            flex: 1,
            padding: '0.875rem',
            border: '2px solid #e5e7eb',
            borderRadius: '8px',
            fontSize: '1rem',
            outline: 'none'
          }}
          onFocus={(e) => e.target.style.borderColor = '#2563eb'}
          onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
        />
        <button 
          onClick={handleCheck}
          disabled={loading || !word.trim()}
          style={{
            padding: '0.875rem 1.75rem',
            background: loading || !word.trim()
              ? '#9ca3af'
              : 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: loading || !word.trim() ? 'not-allowed' : 'pointer',
            whiteSpace: 'nowrap'
          }}
        >
          {loading ? '⏳ Checking...' : '✓ Check Spelling'}
        </button>
      </div>

      {/* Results Section */}
      {result && (
        <div style={{
          padding: '1.5rem',
          borderRadius: '12px',
          backgroundColor: result.isCorrect ? '#d1fae5' : '#fef3c7',
          border: `2px solid ${result.isCorrect ? '#10b981' : '#f59e0b'}`
        }}>
          {result.error ? (
            <div style={{ color: '#dc2626', fontWeight: '600' }}>
              ⚠️ {result.error}
            </div>
          ) : result.isCorrect ? (
            <div style={{ 
              color: '#059669', 
              fontWeight: '700',
              fontSize: '1.125rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ fontSize: '1.5rem' }}>✅</span>
              {result.message}
            </div>
          ) : (
            <div>
              <div style={{ 
                color: '#92400e', 
                fontWeight: '700', 
                marginBottom: '1rem',
                fontSize: '1.125rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{ fontSize: '1.5rem' }}>⚠️</span>
                {result.message}
              </div>

              {result.suggestions && result.suggestions.length > 0 && (
                <div>
                  <div style={{ 
                    fontWeight: '600', 
                    marginBottom: '0.75rem',
                    color: '#78350f',
                    fontSize: '0.9375rem'
                  }}>
                    💡 Did you mean:
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: '0.75rem' 
                  }}>
                    {result.suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => selectSuggestion(suggestion.word)}
                        style={{
                          padding: '0.75rem 1.25rem',
                          backgroundColor: 'white',
                          border: '2px solid #f59e0b',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600',
                          fontSize: '0.9375rem',
                          color: '#92400e',
                          transition: 'all 0.2s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#f59e0b';
                          e.currentTarget.style.color = 'white';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'white';
                          e.currentTarget.style.color = '#92400e';
                          e.currentTarget.style.transform = 'translateY(0)';
                        }}
                      >
                        <span style={{ fontSize: '1rem' }}>{suggestion.word}</span>
                        <span style={{
                          fontSize: '0.75rem',
                          backgroundColor: '#fef3c7',
                          padding: '0.125rem 0.5rem',
                          borderRadius: '4px'
                        }}>
                          Distance: {suggestion.distance}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* How it works */}
      <div style={{
        marginTop: '2rem',
        padding: '1rem',
        backgroundColor: '#f9fafb',
        borderRadius: '8px',
        border: '1px solid #e5e7eb'
      }}>
        <h4 style={{ 
          fontSize: '1rem', 
          fontWeight: '600', 
          marginBottom: '0.5rem',
          color: '#1f2937'
        }}>
          📚 How it works:
        </h4>
        <ul style={{ 
          fontSize: '0.875rem', 
          color: '#6b7280',
          paddingLeft: '1.5rem',
          margin: 0
        }}>
          <li>Uses <strong>Levenshtein Edit Distance</strong> algorithm</li>
          <li>Calculates minimum number of edits (insertions, deletions, substitutions)</li>
          <li>Suggests words within edit distance of 3</li>
          <li>Ranks suggestions by similarity</li>
        </ul>
      </div>
    </div>
  );
}