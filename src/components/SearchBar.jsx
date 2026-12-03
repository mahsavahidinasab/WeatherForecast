import  React, { useState } from "react";

function SearchBar({ onSearch, city }) {
  const [value, setValue] = useState(city);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(value);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <span className="search-icon">⌕</span>
      <input
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search a city..."
        aria-label="City name"
      />
      <button type="submit">Search <span>→</span></button>
    </form>
  );
}

export default SearchBar;