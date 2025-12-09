"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditForm() {
  const router = useRouter();
  const { slug } = useParams();
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tag: "",
  });

  const [tags, setTags] = useState([]);

  useEffect(() => {
    if (!slug) return;

    async function fetchSingleArticle() {
      try {
        const res = await fetch(`http://localhost:4000/auth/articles/${slug}`);
        const data = await res.json();
        console.log(data);

        setFormData({
          title: data.data.title,
          content: data.data.content,
          tag: "",
        });

        setTags(data.data.tags || []);
      } catch (error) {
        console.error("Error fetching article:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSingleArticle();
  }, [slug]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTag = () => {
    if (formData.tag.trim() && !tags.includes(formData.tag.trim())) {
      setTags((prev) => [...prev, formData.tag.trim()]);
      setFormData((prev) => ({ ...prev, tag: "" }));
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = async () => {
    const updatedData = {
      title: formData.title,
      content: formData.content,
      tags: tags,
    };
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://localhost:4000/auth/articles/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", token: `${token}` },
        body: JSON.stringify(updatedData),
      });
      if (res.ok) {
        if (res.status) router.push("/");
      } else {
        alert("Update failed!");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-black bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            Edit Article
          </h1>

          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content
              </label>
              <textarea
                name="content"
                rows="6"
                value={formData.content}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 resize-none"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  name="tag"
                  value={formData.tag}
                  onChange={handleChange}
                  onKeyDown={(e) =>
                    e.key === "Enter" && (e.preventDefault(), handleAddTag())
                  }
                  className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                />

                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Show Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-indigo-100 rounded-full flex items-center gap-2"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="text-indigo-600 font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Submit */}
            <button
              onClick={handleSubmit}
              className="w-full py-3 bg-indigo-600 text-white rounded-lg text-lg font-semibold"
            >
              Update Article
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
