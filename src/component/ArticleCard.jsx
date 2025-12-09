"use client";

import { Eye, Edit, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ViewModal from "./ViewModal";
import DeleteModal from "./DeleteModal";

export default function ArticleCard({ item, user, token }) {
  const router = useRouter();

  const [showView, setShowView] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const isAdmin = user?.role === "Admin";
  const isOwner = user?._id === item.createdBy?._id;

  const canEdit = isAdmin || isOwner;
  const canDelete = isAdmin;

  return (
    <>
      <div className="bg-white shadow-md rounded-lg p-5">
        <h2 className="text-xl font-semibold mb-2 line-clamp-2">
          {item.title}
        </h2>

        <p className="text-gray-600 text-sm mb-2">
          {item.createdBy.firstName} {item.createdBy.lastName}
        </p>

        <p className="text-gray-700 mb-4 line-clamp-3">{item.content}</p>

        <div className="flex gap-3 justify-end">
          <button
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
            onClick={() => setShowView(true)}
          >
            <Eye size={20} />
          </button>

          {canEdit && (
            <button
              className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
              onClick={() => router.push(`/article-edit/${item._id}`)}
            >
              <Edit size={20} />
            </button>
          )}

          {canDelete && (
            <button
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
              onClick={() => setShowDelete(true)}
            >
              <Trash2 size={20} />
            </button>
          )}
        </div>
      </div>

      {showView && (
        <ViewModal item={item} onClose={() => setShowView(false)} />
      )}

      {showDelete && (
        <DeleteModal
          id={item._id}
          token={token}
          onClose={() => setShowDelete(false)}
        />
      )}
    </>
  );
}
