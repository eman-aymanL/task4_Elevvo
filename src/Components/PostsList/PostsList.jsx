
import PostCard from './../PostCard/PostCard';
export default function PostsList({ posts }) {
  if (posts.length === 0) {
    return <p className="text-center text-gray-500">No posts found.</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
