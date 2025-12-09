"use client";

import { useRouter } from "next/navigation";

export default function DeleteModal({ id, token, onClose }) {
  const router = useRouter();

  const handleDelete = async () => {
    try {
      const res = await fetch(`http://localhost:4000/auth/articles/${id}`, {
        method: "DELETE",
        headers: {
          token: `${token}`,
        },
      });

      if (res.ok) {
        alert("Deleted successfully");
        router.refresh();
        onClose();
      } else {
        alert("Delete failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-sm w-full">
        <h2 className="text-xl font-bold mb-4">Delete Article?</h2>

        <p className="text-gray-600 mb-4">
          Are you sure you want to delete this? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">
          <button className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-red-600 text-white rounded"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
