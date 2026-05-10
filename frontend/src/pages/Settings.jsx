import { UploadCloud } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export function Settings() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", bio: user?.bio || "" });

  async function save(event) {
    event.preventDefault();
    const { data } = await api.put("/users/me/profile", form);
    setUser(data.user);
    localStorage.setItem("forum_user", JSON.stringify(data.user));
    toast.success("Profile updated");
  }

  async function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const payload = new FormData();
    payload.append("avatar", file);
    const { data } = await api.post("/users/me/avatar", payload);
    setUser((current) => ({ ...current, avatar: data.avatar }));
    toast.success("Avatar updated");
  }

  return (
    <form onSubmit={save} className="mx-auto max-w-2xl space-y-5">
      <h1 className="text-3xl font-black tracking-tight">Profile settings</h1>
      <div className="panel space-y-4 p-5">
        <label className="block text-sm font-semibold">Name<input className="mt-1" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
        <label className="block text-sm font-semibold">Bio<textarea className="mt-1" rows="5" value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} /></label>
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 p-5 text-sm font-semibold dark:border-zinc-700">
          <UploadCloud size={20} /> Upload avatar
          <input type="file" accept="image/*" className="hidden" onChange={upload} />
        </label>
        <button className="btn-primary">Save changes</button>
      </div>
    </form>
  );
}
