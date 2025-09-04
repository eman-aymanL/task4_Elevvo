export default function LoadMoreButton({ onClick }) {
  return (
    <div className="text-center mt-6">
      <button
        onClick={onClick}
        className="px-6 py-2 bg-amber-400  rounded-lg shadow hover:bg-amber-500"
      >
        Load More
      </button>
    </div>
  );
}
