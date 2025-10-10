
import { createContext, useContext, useState } from "react";

type SearchContextType = {
  query: string;
  setQuery: (value: string) => void;
};

const SearchContext = createContext<SearchContextType | undefined>(undefined);

const LAST_QUERY_KEY = "lastSearchQuery";

export const SearchProvider = ({ children }: { children: React.ReactNode }) => {
  const [query, setQueryState] = useState<string>(() => {
    return localStorage.getItem(LAST_QUERY_KEY) || "";
  });

  const setQuery = (value: string) => {
    setQueryState(value);
    localStorage.setItem(LAST_QUERY_KEY, value);
  };

  return (
    <SearchContext.Provider value={{ query, setQuery }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = (): SearchContextType => {
  const context = useContext(SearchContext);

  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  
  return context;
};
