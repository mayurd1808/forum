import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";
import { Heart, MessageCircle, Pin, UserRound } from "lucide-react";
import { assetUrl } from "../api/client.js";

export function PostCard({ post }) {
  return (
    <article className="panel overflow-hidden">
      {post.image && <img src={assetUrl(post.image)} alt="" className="h-56 w-full object-cover" />}
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
          {post.pinned && <Pin size={14} className="text-amber-500" />}
          <span className="rounded-md px-2 py-1 text-white" style={{ backgroundColor: post.category?.color || "#0f766e" }}>
            {post.category?.name || "General"}
          </span>
          <span className="muted">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
        </div>
        <Link to={`/posts/${post.slug}`} className="block text-xl font-bold leading-tight hover:text-teal-700 dark:hover:text-teal-400">
          {post.title}
        </Link>
        <p className="line-clamp-3 text-sm leading-6 text-slate-600 dark:text-zinc-300">{post.content}</p>
        <div className="flex flex-wrap gap-2">
          {post.tags?.map((tag) => (
            <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
              #{tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-sm dark:border-zinc-800">
          <Link to={`/u/${post.author?.username}`} className="flex items-center gap-2 font-medium">
            {post.author?.avatar ? (
              <img src={assetUrl(post.author.avatar)} alt="" className="h-8 w-8 rounded-full object-cover" />
            ) : (
              <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 dark:bg-zinc-800">
                <UserRound size={16} />
              </span>
            )}
            {post.author?.name || "Member"}
          </Link>
          <div className="flex items-center gap-4 muted">
            <span className="inline-flex items-center gap-1"><Heart size={16} /> {post.likes?.length || 0}</span>
            <span className="inline-flex items-center gap-1"><MessageCircle size={16} /> {post.commentCount || 0}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
