import { useReducer, useRef, useMemo, useCallback } from "react";
import { useTheme } from "./components/ThemeContaxt.jsx";

const ACTIONS = {
  ADD: "add",
  REMOVE: "remove",
  TOGGLE: "toggle",
};

function reducer(movies, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      return [...movies, { id: Date.now(), title: action.payload, watched: false }];
    case ACTIONS.REMOVE:
      return movies.filter((movie) => movie.id !== action.payload);
    case ACTIONS.TOGGLE:
      return movies.map((movie) =>
        movie.id === action.payload ? { ...movie, watched: !movie.watched } : movie
      );
    default:
      return movies;
  }
}

export default function App() {
  const { dark, toggleTheme } = useTheme();
  const [movies, dispatch] = useReducer(reducer, []);
  const inputRef = useRef();

  const addMovie = useCallback(() => {
    const title = inputRef.current.value.trim();
    if (!title) return;
    dispatch({ type: ACTIONS.ADD, payload: title });
    inputRef.current.value = "";
    inputRef.current.focus();
  }, []);

  const removeMovie = useCallback((id) => dispatch({ type: ACTIONS.REMOVE, payload: id }), []);
  const toggleWatched = useCallback((id) => dispatch({ type: ACTIONS.TOGGLE, payload: id }), []);

  const stats = useMemo(() => {
    const total = movies.length;
    const watched = movies.filter((m) => m.watched).length;
    return { total, watched };
  }, [movies]);

  return (
    <div
      className={`min-h-screen p-6 transition-colors duration-500 ${
        dark
          ? "bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 text-white"
          : "bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 text-gray-900"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-extrabold">🎬 My Favorite Movies</h1>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition"
          >
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </header>

        {/* Input */}
        <div className="flex mb-6 gap-2">
          <input
            ref={inputRef}
            type="text"
            placeholder="Add a movie..."
            className="flex-1 px-4 py-2 rounded-l-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm backdrop-blur-sm bg-white/30 dark:bg-gray-700/30 text-black dark:text-white"
            onKeyDown={(e) => e.key === "Enter" && addMovie()}
          />
          <button
            onClick={addMovie}
            className="px-6 py-2 bg-indigo-500 text-white rounded-r-lg hover:bg-indigo-600 transition"
          >
            Add
          </button>
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="backdrop-blur-lg bg-white/20 dark:bg-gray-800/30 p-4 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-transform relative"
            >
              <h2
                className={`text-lg font-semibold ${
                  movie.watched ? "line-through text-gray-400 dark:text-gray-300" : ""
                }`}
              >
                {movie.title}
              </h2>

              <div className="mt-4 flex justify-between items-center">
                <button
                  onClick={() => toggleWatched(movie.id)}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    movie.watched ? "bg-green-500 text-white" : "bg-yellow-400 text-black"
                  } hover:opacity-80 transition`}
                >
                  {movie.watched ? "Watched ✅" : "Mark Watched"}
                </button>
                <button
                  onClick={() => removeMovie(movie.id)}
                  className="px-3 py-1 rounded-full bg-red-500 text-white text-sm hover:opacity-80 transition"
                >
                  🗑️ Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-8 flex gap-4">
          <div className="px-4 py-2 backdrop-blur-lg bg-indigo-100/30 dark:bg-indigo-900/30 rounded-full text-indigo-900 dark:text-indigo-100 font-semibold">
            Total: {stats.total}
          </div>
          <div className="px-4 py-2 backdrop-blur-lg bg-green-100/30 dark:bg-green-900/30 rounded-full text-green-900 dark:text-green-100 font-semibold">
            Watched: {stats.watched}
          </div>
        </div>
      </div>
    </div>
  );
}
