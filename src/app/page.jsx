"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ArticleCard from "../component/ArticleCard";
import Header from "@/component/Header";

export default function Home() {
  const { user, token } = useAuth();
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchArticles = async (query = "") => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:4000/auth/articles?search=${query}`, {
        headers: {
          token: `${token}`,
        },
      });
      const data = await res.json();
      setArticles(data.data || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };


  useEffect(() => {
    if (token) fetchArticles();
  }, [token]);


  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchArticles(search);
    }, 500);
    return () => clearTimeout(timeout);
  }, [search]);

  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      <div className="max-w-6xl mx-auto py-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Articles</h1>

        {/* Search bar */}
        <input
          type="text"
          placeholder="Search articles by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
        />
      </div>

      {loading ? (
        <p className="text-center mt-10">Loading articles...</p>
      ) : articles.length ? (
        <div className="max-w-6xl mx-auto py-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((item) => (
            <ArticleCard key={item._id} item={item} user={user} token={token} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-6">No articles found.</p>
      )}
    </div>
  );
}
