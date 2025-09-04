import './App.css'
import { useState } from 'react';
import Header from './Components/Header/Header';
import SearchBar from './Components/SearchBar/SearchBar';
import CategoryFilter from './Components/CategoryFilter/CategoryFilter';
import LoadMoreButton from './Components/LoadMoreButton/LoadMoreButton';
import PostsList from './Components/PostsList/PostsList';
import postsData from "./data/postsData";








export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [visiblePosts, setVisiblePosts] = useState(9);

  const filteredPosts = postsData.filter((post) => {
    const matchCategory = category === "All" || post.category === category;
    const matchSearch = post.title
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-200">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-6">
        <SearchBar search={search} setSearch={setSearch} />

        <CategoryFilter category={category} setCategory={setCategory} />

        <PostsList posts={filteredPosts.slice(0, visiblePosts)} />

        {visiblePosts < filteredPosts.length && (
          <LoadMoreButton
            onClick={() => setVisiblePosts(visiblePosts + 9)}
          />
        )}
      </div>
    </div>
  );
}
