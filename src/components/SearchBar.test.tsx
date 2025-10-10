import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "./SearchBar";

test("calls change handler when user types", () => {
  const mockOnChange = jest.fn();
  render(<SearchBar value="" onChange={mockOnChange} />);

  const input = screen.getByPlaceholderText(/Search for a movie.../i);
  fireEvent.change(input, { target: { value: "Interstellar" } });

  expect(mockOnChange).toHaveBeenCalledWith("Interstellar");
});
