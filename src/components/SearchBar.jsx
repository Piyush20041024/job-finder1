import { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch }) {
  // State variables to store user input for job role and city
  const [keyword, setKeyword] = useState("");
  const [city, setCity] = useState("");

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    if (!keyword && !city) return; // Avoid empty searches
    onSearch(keyword, city); // Call the parent function with search inputs
  };

  return (
    // Form container styled with "search-bar" CSS
    <form onSubmit={handleSubmit} className="search-bar">
      {/* Input field for job role/keyword */}
      <input
        type="text"
        placeholder="🔍 Job role..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)} // Updates keyword state
      />

      {/* Input field for city/location */}
      <input
        type="text"
        placeholder="📍 City..."
        value={city}
        onChange={(e) => setCity(e.target.value)} // Updates city state
      />

      {/* Submit button */}
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
