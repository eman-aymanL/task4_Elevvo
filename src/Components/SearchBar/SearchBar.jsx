export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search posts..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full md:w-1/2 border rounded-lg px-4 py-2 mb-4"
    />
  );
}
