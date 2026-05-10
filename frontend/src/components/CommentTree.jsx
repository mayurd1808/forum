import { formatDistanceToNow } from "date-fns";
import { Heart, Reply, Trash2, UserRound } from "lucide-react";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { api, assetUrl } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export function CommentTree({ comments, postId, onCreated, onDeleted }) {
  const [replyTo, setReplyTo] = useState(null);
  const [content, setContent] = useState("");
  const { user } = useAuth();
  const roots = useMemo(() => comments.filter((comment) => !comment.parent), [comments]);
  const byParent = useMemo(() => {
    return comments.reduce((map, comment) => {
      if (comment.parent) map[comment.parent] = [...(map[comment.parent] || []), comment];
      return map;
    }, {});
  }, [comments]);

  async function submit(event) {
    event.preventDefault();
    if (!user) return toast.error("Log in to reply");
    const { data } = await api.post(`/comments/post/${postId}`, { content, parent: replyTo });
    setContent("");
    setReplyTo(null);
    onCreated(data.comment);
  }

  async function remove(id) {
    await api.delete(`/comments/${id}`);
    onDeleted(id);
  }

  function renderComment(comment, depth = 0) {
    return (
      <div key={comment._id} className={`${depth ? "ml-6 border-l border-slate-200 pl-4 dark:border-zinc-800" : ""} space-y-3`}>
        <div className="rounded-lg bg-slate-50 p-4 dark:bg-zinc-950">
          <div className="flex items-start justify-between gap-3">
            <div className="flex gap-3">
              {comment.author?.avatar ? (
                <img src={assetUrl(comment.author.avatar)} alt="" className="h-9 w-9 rounded-full object-cover" />
              ) : (
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white dark:bg-zinc-900"><UserRound size={17} /></span>
              )}
              <div>
                <p className="font-semibold">{comment.author?.name}</p>
                <p className="muted text-xs">{formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}</p>
              </div>
            </div>
            {(user?.id === comment.author?._id || user?.role === "admin") && (
              <button onClick={() => remove(comment._id)} className="text-slate-400 hover:text-red-600" aria-label="Delete comment">
                <Trash2 size={16} />
              </button>
            )}
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-6">{comment.content}</p>
          <div className="mt-3 flex gap-3 text-sm muted">
            <button className="inline-flex items-center gap-1"><Heart size={15} /> {comment.likes?.length || 0}</button>
            <button className="inline-flex items-center gap-1" onClick={() => setReplyTo(comment._id)}><Reply size={15} /> Reply</button>
          </div>
        </div>
        {(byParent[comment._id] || []).map((child) => renderComment(child, depth + 1))}
      </div>
    );
  }

  return (
    <section className="panel space-y-5 p-5">
      <h2 className="text-lg font-bold">Comments</h2>
      <form onSubmit={submit} className="space-y-3">
        {replyTo && <p className="text-sm muted">Replying in thread <button type="button" onClick={() => setReplyTo(null)} className="font-semibold text-teal-700">cancel</button></p>}
        <textarea rows="4" placeholder="Share a thoughtful reply" value={content} onChange={(event) => setContent(event.target.value)} required />
        <button className="btn-primary">Comment</button>
      </form>
      <div className="space-y-4">{roots.map((comment) => renderComment(comment))}</div>
    </section>
  );
}
