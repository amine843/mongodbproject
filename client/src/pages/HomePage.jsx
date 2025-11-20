import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api.js";
import { useAuth } from "../AuthContext.jsx";
import GlassLayout from "../layouts/GlassLayout.jsx";
import homeImage from "../assets/173312-minimalisme-conception-violette-de_teintes_et_de_nuances-magenta-3840x2160.png";   // 👈

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    (async () => {
      const res = await API.get("/posts");
      setPosts(res.data);
    })();
  }, []);

  return (
    <GlassLayout
      title="Blog posts"
      subtitle={user ? "Create and manage your posts." : "Browse public posts."}
      image={homeImage}   

    >
      <div className="space-y-4">
        {user && (
          <div className="flex justify-end mb-2">
            <Link
              to="/new"
              className="px-4 py-2 rounded-xl bg-emerald-500 text-sm font-semibold text-white hover:bg-emerald-600 transition shadow-emerald-500/30 shadow-lg"
            >
              Create New Post
            </Link>
          </div>
        )}

        {posts.length === 0 && (
          <p className="text-sm text-gray-300">No posts yet.</p>
        )}

        <div className="space-y-3 max-h-[340px] overflow-y-auto pr-2">
          {posts.map((post) => (
            <div
              key={post._id}
              className="bg-black/20 border border-white/10 rounded-2xl px-4 py-3"
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-base font-semibold text-white">
                  {post.title}
                </h3>
                {user &&
                  post.author &&
                  user.username === post.author.username && (
                    <Link
                      to={`/edit/${post._id}`}
                      className="text-xs text-emerald-400 hover:underline"
                    >
                      Edit
                    </Link>
                  )}
              </div>
              <p className="text-sm text-gray-200 mb-1">{post.content}</p>
              <p className="text-[11px] text-gray-400">
                By {post.author?.username || "Unknown"} •{" "}
                {new Date(post.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </GlassLayout>
  );
}
