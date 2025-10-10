import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router";
import MovieCard from "./MovieCard";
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

test("renders movie title and poster", () => {
  render(
    <BrowserRouter>
      <MovieCard movie={mockMovie} />
    </BrowserRouter>
  );
  expect(screen.getByText("Inception")).toBeInTheDocument();
  expect(screen.getByAltText("Inception")).toBeInTheDocument();
});
