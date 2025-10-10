type SearchBarProps = {
  value: string;
  onChange: (val: string) => void;
};

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }: SearchBarProps) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search for a movie..."
      className="w-full px-4 py-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}

export default SearchBar
