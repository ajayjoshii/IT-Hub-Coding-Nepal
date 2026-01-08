import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function SearchBar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Initialize query from URL if present
  const params = new URLSearchParams(location.search);
  const initialQuery = params.get("search") || "";

  const [query, setQuery] = useState(initialQuery);

  // Handle input changes
  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    // Update URL query parameter only on /courses route
    const searchParams = new URLSearchParams();
    if (value.trim() !== "") searchParams.set("search", value);

    const url = `/courses?${searchParams.toString()}`;
    navigate(url, { replace: true }); // replace to avoid history spam
  };

  // Clear search input when navigating away from /courses
  useEffect(() => {
    if (location.pathname !== "/courses") {
      setQuery("");
    } else {
      // If coming back to /courses, restore query from URL
      const params = new URLSearchParams(location.search);
      setQuery(params.get("search") || "");
    }
  }, [location.pathname, location.search]);

  return (
    <div className="max-w-md mx-auto my-3">
      <div className="relative">
        {/* Search Icon */}
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
          🔍
        </span>

        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search courses..."
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 shadow-sm text-white placeholder-white
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
        />
      </div>
    </div>
  );
}
