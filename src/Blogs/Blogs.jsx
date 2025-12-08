import { useState } from "react";
import { Link } from "react-router-dom";

const blogsData = [
  { id: 1, title: "How to Stay Productive Every Day", desc: "Learn daily productivity habits that actually work.", category: "Productivity", time: "4 min read" },
  { id: 2, title: "Best Study Techniques for Students", desc: "Top methods to score higher with less effort.", category: "Study Tips", time: "5 min read" },
  { id: 3, title: "Why Task Management Improves Your Life", desc: "To-do lists can transform your workflow.", category: "Lifestyle", time: "3 min read" },
  { id: 4, title: "How to Build Strong Focus", desc: "Simple ways to train your mind for deep focus.", category: "Focus", time: "6 min read" },
  { id: 5, title: "Morning Routines That Boost Productivity", desc: "A perfect morning equals a perfect day.", category: "Routine", time: "4 min read" },
  { id: 6, title: "Top Time Management Hacks", desc: "Powerful hacks that save hours daily.", category: "Time", time: "5 min read" },
  { id: 7, title: "How To Avoid Burnout", desc: "Protect your mental energy with smart habits.", category: "Mental Health", time: "4 min read" },
];

function Blogs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Latest");

  const categories = ["All", "Productivity", "Study Tips", "Lifestyle", "Focus", "Routine", "Time", "Mental Health"];

  const filteredBlogs = blogsData
    .filter(
      (b) =>
        (category === "All" || b.category === category) &&
        (b.title.toLowerCase().includes(search.toLowerCase()) ||
          b.desc.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => {
      if (sort === "A-Z") return a.title.localeCompare(b.title);
      if (sort === "Z-A") return b.title.localeCompare(a.title);
      return b.id - a.id; // Latest first
    });

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">

      {/* Title */}
      <h1 className="text-4xl font-extrabold mb-6 text-center text-black">Explore Our Blogs</h1>

      {/* Search */}
      <div className="flex justify-center mb-6">
        <div className="flex items-center border-2 border-black rounded-xl w-full max-w-lg bg-white px-4">
          <span className="text-black text-xl mr-3">🔍</span>
          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full py-3 text-black placeholder-gray-600 bg-transparent outline-none"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full border-2 text-sm font-semibold transition-all 
              ${category === cat ? "bg-black text-white border-black" : "bg-white text-black border-black hover:bg-black hover:text-white"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="flex justify-end mb-6">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border-2 border-black px-3 py-2 bg-white text-black rounded-lg outline-none"
        >
          <option value="Latest">Latest</option>
          <option value="A-Z">A–Z</option>
          <option value="Z-A">Z–A</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredBlogs.map((blog) => (
          <div
            key={blog.id}
            className="p-5 border-2 border-black rounded-2xl bg-white shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
          >
            {/* Category */}
            <span className="text-xs bg-gray-200 px-4 py-1 rounded-full font-bold border border-black text-black">
              {blog.category}
            </span>

            <h2 className="text-2xl font-bold mt-3 text-black">{blog.title}</h2>
            <p className="text-gray-700 mt-2">{blog.desc}</p>

            <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
              <span>⏱ {blog.time}</span>
            </div>

            <Link to={`/blogs/${blog.id}`}>
              <button className="mt-5 w-full py-2 border-2 border-black rounded-lg bg-white text-black font-semibold hover:bg-black hover:text-white transition-all">
                Read More →
              </button>
            </Link>
          </div>
        ))}
      </div>

      {filteredBlogs.length === 0 && (
        <p className="text-center text-gray-600 mt-10">No blogs found.</p>
      )}
    </div>
  );
}

export default Blogs;
