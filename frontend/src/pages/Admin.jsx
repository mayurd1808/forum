import { ShieldCheck, Users, FileText, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api/client.js";

export function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    Promise.all([api.get("/admin/dashboard"), api.get("/admin/users")]).then(([dashboard, userList]) => {
      setStats(dashboard.data.stats);
      setUsers(userList.data.users);
    });
  }, []);

  async function updateUser(id, patch) {
    const { data } = await api.patch(`/admin/users/${id}`, patch);
    setUsers((current) => current.map((user) => (user._id === id ? data.user : user)));
    toast.success("User updated");
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">Moderation</p>
        <h1 className="text-3xl font-black tracking-tight">Admin control panel</h1>
      </div>
      <section className="grid gap-4 sm:grid-cols-4">
        <AdminStat icon={<Users />} label="Users" value={stats?.users ?? "-"} />
        <AdminStat icon={<FileText />} label="Posts" value={stats?.posts ?? "-"} />
        <AdminStat icon={<MessageCircle />} label="Comments" value={stats?.comments ?? "-"} />
        <AdminStat icon={<ShieldCheck />} label="Suspended" value={stats?.suspended ?? "-"} />
      </section>
      <section className="panel overflow-hidden">
        <div className="border-b border-slate-100 p-5 dark:border-zinc-800">
          <h2 className="font-bold">Members</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-zinc-950">
              <tr><th className="px-5 py-3">User</th><th>Status</th><th>Role</th><th>Activity</th><th>Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {users.map((user) => (
                <tr key={user._id}>
                  <td className="px-5 py-4"><p className="font-semibold">{user.name}</p><p className="muted">@{user.username}</p></td>
                  <td>{user.status}</td>
                  <td>{user.role}</td>
                  <td>{user.postCount} posts / {user.commentCount} comments</td>
                  <td className="space-x-2">
                    <button className="btn-secondary px-3 py-1" onClick={() => updateUser(user._id, { status: user.status === "active" ? "suspended" : "active", role: user.role })}>
                      {user.status === "active" ? "Suspend" : "Activate"}
                    </button>
                    <button className="btn-secondary px-3 py-1" onClick={() => updateUser(user._id, { role: user.role === "admin" ? "user" : "admin", status: user.status })}>
                      {user.role === "admin" ? "Demote" : "Admin"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function AdminStat({ icon, label, value }) {
  return (
    <div className="panel flex items-center gap-3 p-5">
      <span className="grid h-11 w-11 place-items-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300">{icon}</span>
      <div>
        <p className="text-2xl font-black">{value}</p>
        <p className="muted text-sm">{label}</p>
      </div>
    </div>
  );
}
