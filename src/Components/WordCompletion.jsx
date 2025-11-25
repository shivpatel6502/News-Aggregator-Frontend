// src/components/WordCompletion.jsx
import React, { useState, useEffect, useRef } from 'react';
import { getWordCompletions } from '../services/api.service';
import './WordCompletion.css';

const WordCompletion = () => {
  const [input, setInput] = useState('');
  const [completions, setCompletions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const fetchCompletions = async () => {
      if (input.length < 2) {
        setCompletions([]);
        setShowDropdown(false);
        return;
      }

      setLoading(true);
      try {
        const data = await getWordCompletions(input);
        setCompletions(data.completions || []);
        setShowDropdown(true);
      } catch (err) {
        console.error('Error fetching completions:', err);
        setCompletions([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchCompletions, 300);
    return () => clearTimeout(debounceTimer);
  }, [input]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e) => {
    if (!showDropdown || completions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < completions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && completions[selectedIndex]) {
          selectCompletion(completions[selectedIndex]);
        }
        break;
      case 'Escape':
        setShowDropdown(false);
        setSelectedIndex(-1);
        break;
      default:
        break;
    }
  };

  const selectCompletion = (completion) => {
    setInput(completion);
    setShowDropdown(false);
    setSelectedIndex(-1);
  };

  return (
    <div className="word-completion-container">
      <h2>Word Completion (Autocomplete)</h2>
      <p className="description">
        Start typing to see word suggestions. Uses prefix matching for fast completion.
      </p>

      <div className="autocomplete-wrapper" ref={dropdownRef}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Start typing a word..."
          className="completion-input"
        />

        {loading && <span className="loading-indicator">Loading...</span>}

        {showDropdown && completions.length > 0 && (
          <ul className="completions-dropdown">
            {completions.map((completion, index) => (
              <li
                key={index}
                className={`completion-item ${index === selectedIndex ? 'selected' : ''}`}
                onClick={() => selectCompletion(completion)}
                onMouseEnter={() => setSelectedIndex(index)}
              >
                <span className="match-part">{input}</span>
                <span className="rest-part">{completion.substring(input.length)}</span>
              </li>
            ))}
          </ul>
        )}

        {showDropdown && completions.length === 0 && !loading && input.length >= 2 && (
          <div className="no-completions">No suggestions found</div>
        )}
      </div>

      {input && (
        <div className="selected-word">
          <strong>Selected word:</strong> {input}
        </div>
      )}
    </div>
  );
};

export default WordCompletion;