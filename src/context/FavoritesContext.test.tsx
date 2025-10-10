import { render, screen, fireEvent } from "@testing-library/react";
import { FavoritesProvider, useFavorites } from "./FavoritesContext";
import { Movie } from "../types";

const mockMovie: Movie = {
  id: "1",
  title: "Inception",
  year: "2010",
  rating: 8.8,
  genres: ["Action", "Sci-Fi"],
  runtime: 148,
  overview: "A mind-bending thriller.",
  poster: "https://example.com/inception.jpg",
};

const FavoritesTester = () => {
  const { favorites, addFavorite, removeFavorite, clearFavorites, isFavorite } =
    useFavorites();

  return (
    <div>
      <button onClick={() => addFavorite(mockMovie)}>Add</button>
      <button onClick={() => removeFavorite(Number(mockMovie.id))}>
        Remove
      </button>
      <button onClick={clearFavorites}>Clear</button>
      <div data-testid="favorites-length">{favorites.length}</div>
      <div data-testid="is-favorite">
        {isFavorite(mockMovie.id) ? "Yes" : "No"}
      </div>
    </div>
  );
};

describe("FavoritesContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("adds, checks, and removes a favorite", () => {
    render(
      <FavoritesProvider>
        <FavoritesTester />
      </FavoritesProvider>
    );

    const addBtn = screen.getByText("Add");
    const removeBtn = screen.getByText("Remove");
    const clearBtn = screen.getByText("Clear");
    const favCount = screen.getByTestId("favorites-length");
    const isFav = screen.getByTestId("is-favorite");

    fireEvent.click(addBtn);
    expect(favCount.textContent).toBe("1");
    expect(isFav.textContent).toBe("Yes");

    fireEvent.click(removeBtn);
    expect(favCount.textContent).toBe("0");
    expect(isFav.textContent).toBe("No");

    fireEvent.click(addBtn);
    fireEvent.click(clearBtn);
    expect(favCount.textContent).toBe("0");
  });
});
