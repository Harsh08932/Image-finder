import React, { useState } from "react";
import { useGlobalContext } from "./context";

const SearchForm = () => {
  const {searchTerm, setSearchTerm} = useGlobalContext();
  const [searchValue,setSearchValue] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!searchValue) return;
    setSearchTerm(searchValue);
  }
  return (
    <section>
      <h1 className="title">Image Finder...</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search images..."
          name="search"
          className="form-input search-input"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <button type="submit" className="btn">
          Search
        </button>
      </form>
    </section>
  );
};

export default SearchForm;
