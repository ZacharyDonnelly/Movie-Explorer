import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { Movie } from "../types";
import { useSearch } from "../context/SearchContext";
import ReturnHomeButton from "../components/ReturnHomeButton";

const Search: React.FC = () => {
  const { query, setQuery } = useSearch();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (query.trim() === "") {
      setMovies([]);
      return;
    }

    const fetchMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/movies/search?q=${query}`);
        if (!res.ok) throw new Error("Failed to fetch search results");
        const data = await res.json();
        setMovies(data);
      } catch (err) {
        setError("An error occurred while searching.");
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(() => {
      fetchMovies();
    }, 300);

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <main className="min-h-screen bg-gray-900 text-white px-4 py-6">
      <div className="max-w-3xl mx-auto flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Search Movies</h1>
        <ReturnHomeButton />
      </div>
      <div className="max-w-3xl mx-auto mb-8">
        <SearchBar value={query} onChange={setQuery} />
      </div>
      {loading && <p className="text-center text-gray-400">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && movies.length === 0 && query !== "" && (
        <p className="text-center text-gray-500">No results found.</p>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
};

export default Search;
