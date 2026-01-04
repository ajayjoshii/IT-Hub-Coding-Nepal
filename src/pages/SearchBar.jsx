import { useState, useEffect, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { courses } from "../data/courses";

export default function SearchBar() {
  const location = useLocation();
  const navigate = useNavigate();

  // Initialize query from URL ?search=
  const params = new URLSearchParams(location.search);
  const initialQuery = params.get("search") || "";

  const [query, setQuery] = useState(initialQuery);
  const [showDropdown, setShowDropdown] = useState(false);

  /* Normalize text (remove spaces, lowercase) */
  const normalize = (text) => text.toLowerCase().replace(/\s+/g, "");

  /* Check if query letters appear in sequence and return match info */
  const getMatchInfo = (text, q) => {
    let tIndex = 0;
    let qIndex = 0;
    let positions = [];
    while (tIndex < text.length && qIndex < q.length) {
      if (text[tIndex] === q[qIndex]) {
        positions.push(tIndex);
        qIndex++;
      }
      tIndex++;
    }
    return qIndex === q.length ? positions : null;
  };

  /* Filtered and sorted results based on query */
  const filteredCourses = useMemo(() => {
    if (!query.trim()) return [];
    const q = normalize(query);

    const matches = courses
      .map((course) => {
        const titlePositions = getMatchInfo(normalize(course.title), q);
        const categoryPositions = getMatchInfo(normalize(course.category), q);

        if (titlePositions || categoryPositions) {
          // Use titlePositions if available, otherwise categoryPositions
          const positions = titlePositions || categoryPositions;

          // Compute score: closer letters + earlier start index = higher rank
          const score = positions[0] + (positions[positions.length - 1] - positions[0]);
          return { course, score };
        }
        return null;
      })
      .filter(Boolean)
      .sort((a, b) => a.score - b.score) // lower score = better match
      .slice(0, 6); // limit suggestions

    return matches.map((m) => m.course);
  }, [query]);

  /* Update URL query in real-time */
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (query) {
      params.set("search", query);
      setShowDropdown(true);
    } else {
      params.delete("search");
      setShowDropdown(false);
    }
    navigate({ search: params.toString() }, { replace: true });
  }, [query]);

  /* Highlight matched letters in sequence */
  const highlightText = (text) => {
    const q = normalize(query.trim());
    if (!q) return text;

    let result = [];
    let tIndex = 0;
    let qIndex = 0;

    while (tIndex < text.length) {
      if (qIndex < q.length && text[tIndex].toLowerCase() === q[qIndex]) {
        result.push(
          <span key={tIndex} className="text-blue-600 font-semibold">
            {text[tIndex]}
          </span>
        );
        qIndex++;
      } else {
        result.push(text[tIndex]);
      }
      tIndex++;
    }
    return result;
  };

  return (
    <div className="relative w-72">
      {/* Input */}
      <div className="relative">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search courses..."
          onFocus={() => query && setShowDropdown(true)}
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 bg-white text-black
                     focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Dropdown */}
      {showDropdown && filteredCourses.length > 0 && (
        <ul className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200
                       rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto">
          {filteredCourses.map((course) => (
            <li
              key={course.id}
              className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
              onClick={() => setShowDropdown(false)} // auto-close dropdown
            >
              <Link
                to="/courses"
                state={{ search: course.title }}
                className="flex flex-col text-gray-800"
              >
                <span>{highlightText(course.title)}</span>
                <span className="text-xs text-gray-500">
                  {highlightText(course.category)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {/* No result */}
      {showDropdown && query && filteredCourses.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200
                        rounded-xl shadow-lg z-50 px-4 py-3 text-gray-500 text-sm">
          No courses found
        </div>
      )}
    </div>
  );
}



