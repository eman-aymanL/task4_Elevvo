export default function CategoryFilter({ category, setCategory }) {
  const categories = ["All", "Tech", "Travel", "Food"];

  return (
    <div className="flex gap-3 mb-6 flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className={`px-4 py-2 rounded-lg border ${
            category === cat
              ? "bg-amber-400 text-red-700"
              : "bg-white  hover:bg-gray-100"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
