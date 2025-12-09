"use client"; // <-- Add this at the top
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const router = useRouter();
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">Knowledge Hub</h1>

        {isAuthenticated ? (
          <div className="flex items-center gap-4">
            <button
              onClick={logout}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
            >
              Logout
            </button>
            <button
             onClick={() => router.push("/create-article")}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
            >
              create Article
            </button>
          </div>
        ) : <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium" onClick={() => router.push("/login")} >Login</button>}
      </div>
    </header>
  );
}
