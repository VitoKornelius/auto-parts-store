// src/components/SearchBar.js
import React from 'react';
import '../styles/SearchBar.css'; // Import styles for the search bar

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Пошук товарів..."
      />
    </div>
  );
}

export default SearchBar;
