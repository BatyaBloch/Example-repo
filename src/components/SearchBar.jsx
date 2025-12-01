import './SearchBar.css'

function SearchBar({ searchTerm, onSearchChange, placeholder }) {
  return (
    <div className="search-bar-container">
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder || "Search activities..."}
          className="search-input"
        />
        {searchTerm && (
          <button
            className="clear-button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar

