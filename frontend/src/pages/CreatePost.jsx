import { ImagePlus } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client.js";

export function CreatePost() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", category: "", tags: "" });
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/categories").then(({ data }) => {
      setCategories(data.categories);
      setForm((current) => ({ ...current, category: data.categories[0]?._id || "" }));
    });
  }, []);

  async function submit(event) {
    event.preventDefault();
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    if (image) payload.append("image", image);
    const { data } = await api.post("/posts", payload, { headers: { "Content-Type": "multipart/form-data" } });
    toast.success("Post published");
    navigate(`/posts/${data.post.slug}`);
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-3xl space-y-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">New discussion</p>
        <h1 className="text-3xl font-black tracking-tight">Start a useful thread</h1>
      </div>
      <div className="panel space-y-4 p-5">
        <label className="block text-sm font-semibold">Title<input className="mt-1" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required /></label>
        <label className="block text-sm font-semibold">Category<select className="mt-1" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} required>{categories.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}</select></label>
        <label className="block text-sm font-semibold">Content<textarea className="mt-1" rows="10" value={form.content} onChange={(event) => setForm({ ...form, content: event.target.value })} required /></label>
        <label className="block text-sm font-semibold">Tags<input className="mt-1" placeholder="react, mongodb, help" value={form.tags} onChange={(event) => setForm({ ...form, tags: event.target.value })} /></label>
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 p-5 text-sm font-semibold dark:border-zinc-700">
          <ImagePlus size={20} /> {image ? image.name : "Attach an image"}
          <input type="file" accept="image/*" className="hidden" onChange={(event) => setImage(event.target.files?.[0])} />
        </label>
        <button className="btn-primary">Publish post</button>
      </div>
    </form>
  );
}
