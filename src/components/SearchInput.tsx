import './SearchInput.css'

interface SearchInputProps {
  query: string
  setQuery: (val: string) => void
  placeholder?: string
}

/**
 * SearchInput Component
 * 
 * Provides a controlled text input for filtering the component library.
 * Includes a clear button when text is present.
 *
 * @param {SearchInputProps} props - Controlled input properties
 * @returns {JSX.Element} React Component
 */

export default function SearchInput({ query, setQuery, placeholder }: SearchInputProps) {
  return (
    <div className="search-input-wrapper">
      <span className="search-icon">⌕</span>
      <input
        type="text"
        className="search-input"
        placeholder={placeholder || 'Search components...'}
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      {query && (
        <button className="search-clear" onClick={() => setQuery('')} title="Clear search">
          ✕
        </button>
      )}
    </div>
  )
}
