import { Heart, MessageCircle, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import { api, assetUrl } from "../api/client.js";
import { CommentTree } from "../components/CommentTree.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export function PostDetail() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    api.get(`/posts/${slug}`).then(({ data }) => {
      setPost(data.post);
      return api.get(`/comments/post/${data.post._id}`);
    }).then(({ data }) => setComments(data.comments));
  }, [slug]);

  async function like() {
    if (!user) return toast.error("Log in to like posts");
    const { data } = await api.post(`/posts/${post._id}/like`);
    setPost((current) => ({ ...current, likes: Array.from({ length: data.likes }, (_, index) => current.likes[index] || index) }));
  }

  if (!post) return <div className="panel p-6">Loading discussion...</div>;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <article className="panel overflow-hidden">
        {post.image && <img src={assetUrl(post.image)} alt="" className="max-h-[460px] w-full object-cover" />}
        <div className="space-y-5 p-6">
          <span className="inline-flex rounded-md px-2 py-1 text-xs font-bold uppercase text-white" style={{ backgroundColor: post.category?.color || "#0f766e" }}>{post.category?.name}</span>
          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">{post.title}</h1>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5 dark:border-zinc-800">
            <Link to={`/u/${post.author?.username}`} className="flex items-center gap-3">
              {post.author?.avatar ? <img src={assetUrl(post.author.avatar)} alt="" className="h-10 w-10 rounded-full object-cover" /> : <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 dark:bg-zinc-800"><UserRound size={18} /></span>}
              <div>
                <p className="font-semibold">{post.author?.name}</p>
                <p className="muted text-sm">@{post.author?.username}</p>
              </div>
            </Link>
            <div className="flex gap-2">
              <button onClick={like} className="btn-secondary"><Heart size={17} /> {post.likes?.length || 0}</button>
              <span className="btn-secondary"><MessageCircle size={17} /> {post.commentCount || comments.length}</span>
            </div>
          </div>
          <p className="whitespace-pre-wrap leading-8 text-slate-700 dark:text-zinc-200">{post.content}</p>
        </div>
      </article>
      <CommentTree postId={post._id} comments={comments} onCreated={(comment) => setComments((current) => [...current, comment])} onDeleted={(id) => setComments((current) => current.filter((comment) => comment._id !== id))} />
    </div>
  );
}
