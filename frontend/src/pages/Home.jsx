import { Filter, Flame, MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api/client.js";
import { PostCard } from "../components/PostCard.jsx";

export function Home() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [activeCategory, setActiveCategory] = useState("");
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  useEffect(() => {
    api.get("/categories").then(({ data }) => setCategories(data.categories));
  }, []);

  useEffect(() => {
    api
      .get("/posts", { params: { page, category: activeCategory, search } })
      .then(({ data }) => {
        setPosts(page === 1 ? data.posts : (current) => [...current, ...data.posts]);
        setPages(data.pages || 1);
      });
  }, [page, activeCategory, search]);

  function chooseCategory(slug) {
    setActiveCategory(slug);
    setPage(1);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">Community board</p>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Fresh discussions from builders, learners, and moderators.</h1>
          </div>
          <div className="panel flex items-center gap-3 px-4 py-3">
            <Flame className="text-amber-500" />
            <div>
              <p className="text-sm font-bold">{posts.length} visible threads</p>
              <p className="muted text-xs">Updated as people post</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button onClick={() => chooseCategory("")} className={activeCategory === "" ? "btn-primary" : "btn-secondary"}>
            All
          </button>
          {categories.map((category) => (
            <button key={category._id} onClick={() => chooseCategory(category.slug)} className={activeCategory === category.slug ? "btn-primary" : "btn-secondary"}>
              {category.name}
            </button>
          ))}
        </div>
        {posts.length ? (
          <div className="space-y-4">{posts.map((post) => <PostCard key={post._id} post={post} />)}</div>
        ) : (
          <div className="panel grid min-h-72 place-items-center p-8 text-center">
            <div>
              <MessageSquare className="mx-auto mb-3 text-slate-400" size={38} />
              <h2 className="text-xl font-bold">No discussions yet</h2>
              <p className="muted mt-2">Start the first thread or adjust the filters.</p>
            </div>
          </div>
        )}
        {page < pages && <button className="btn-secondary w-full" onClick={() => setPage((current) => current + 1)}>Load more</button>}
      </section>
      <aside className="space-y-4">
        <div className="panel p-5">
          <div className="flex items-center gap-2">
            <Filter size={18} />
            <h2 className="font-bold">Categories</h2>
          </div>
          <div className="mt-4 space-y-3">
            {categories.map((category) => (
              <button key={category._id} onClick={() => chooseCategory(category.slug)} className="flex w-full items-center justify-between rounded-md bg-slate-50 px-3 py-2 text-left text-sm dark:bg-zinc-950">
                <span>{category.name}</span>
                <span className="muted">{category.postCount}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
