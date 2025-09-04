export default function PostCard({ post }) {
  return (
    <div className="bg-amber-400 p-3 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
        <p className="text-sm text-gray-500 mb-2">{post.date}</p>
        <p className="text-gray-700 mb-3">{post.description}</p>
        <span className="text-sm font-medium text-red-700">
          {post.category}
        </span>
      </div>
    </div>
  );
}
