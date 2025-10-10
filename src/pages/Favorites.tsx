import MovieCard from "../components/MovieCard";
import ReturnHomeButton from "../components/ReturnHomeButton";
import { useFavorites } from "../context/FavoritesContext";

const Favorites: React.FC = () => {
  const { favorites, removeFavorite, clearFavorites } =
    useFavorites();

  return (
    <main className="min-h-screen bg-gray-900 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Your Favorites</h1>

        <div className="flex gap-4 items-center">
          {favorites.length > 0 && (
            <button
              onClick={clearFavorites}
              className="bg-red-600 hover:bg-red-700 transition-colors px-5 py-2 rounded font-semibold"
            >
              Clear All
            </button>
          )}
          <ReturnHomeButton />
        </div>
      </div>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-400 text-xl mt-20">
          You have no favorite movies yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {favorites.map((movie) => (
            <div key={movie.id} className="relative group">
              <MovieCard movie={movie} />
              <button
                onClick={() => removeFavorite(Number(movie.id))}
                className="absolute top-2 right-2 bg-red-600 rounded-full p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label={`Remove ${movie.title} from favorites`}
                title={`Remove ${movie.title}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Favorites;
