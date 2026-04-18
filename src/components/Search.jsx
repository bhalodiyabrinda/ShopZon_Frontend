import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

function Search() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (value) => {
    setQuery(value);

    navigate("/all-product", {
      state: { search: value },
    });
  };

  return (
    <div className="hidden md:flex items-center w-1/3 px-3 py-3 bg-gray-100 rounded-md">
      <MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />

      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full ml-2 bg-transparent outline-none"
      />
    </div>
  );
}

export default Search;
