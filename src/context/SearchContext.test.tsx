import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchProvider, useSearch } from "./SearchContext";

const LAST_QUERY_KEY = "lastSearchQuery";

const TestComponent = () => {
  const { query, setQuery } = useSearch();

  return (
    <div>
      <p data-testid="query">{query}</p>
      <button onClick={() => setQuery("new query")}>Set Query</button>
    </div>
  );
};

describe("SearchContext", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  test("initializes query from localStorage", () => {
    localStorage.setItem(LAST_QUERY_KEY, "stored query");

    render(
      <SearchProvider>
        <TestComponent />
      </SearchProvider>
    );

    expect(screen.getByTestId("query").textContent).toBe("stored query");
  });

  test("initializes query as empty string if no localStorage", () => {
    render(
      <SearchProvider>
        <TestComponent />
      </SearchProvider>
    );

    expect(screen.getByTestId("query").textContent).toBe("");
  });

  test("setQuery updates state and localStorage", () => {
    render(
      <SearchProvider>
        <TestComponent />
      </SearchProvider>
    );

    const button = screen.getByRole("button", { name: /set query/i });

    userEvent.click(button);

    expect(screen.getByTestId("query").textContent).toBe("new query");
    expect(localStorage.getItem(LAST_QUERY_KEY)).toBe("new query");
  });

  test("useSearch throws error if used outside SearchProvider", () => {
    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const TestInvalid = () => {
      useSearch();
      return null;
    };

    expect(() => render(<TestInvalid />)).toThrow(
      "useSearch must be used within a SearchProvider"
    );

    consoleError.mockRestore();
  });
});
