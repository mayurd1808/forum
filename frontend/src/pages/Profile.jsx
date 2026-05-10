import { CalendarDays, MessageSquare, Trophy, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { assetUrl, api } from "../api/client.js";

export function Profile() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get(`/users/${username}`).then(({ data }) => setProfile(data.user));
  }, [username]);

  if (!profile) return <div className="panel p-6">Loading profile...</div>;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <section className="panel p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {profile.avatar ? <img src={assetUrl(profile.avatar)} alt="" className="h-24 w-24 rounded-full object-cover" /> : <span className="grid h-24 w-24 place-items-center rounded-full bg-slate-100 dark:bg-zinc-800"><UserRound size={40} /></span>}
          <div className="flex-1">
            <h1 className="text-3xl font-black tracking-tight">{profile.name}</h1>
            <p className="muted">@{profile.username}</p>
            <p className="mt-3 max-w-2xl leading-7">{profile.bio || "This member has not added a bio yet."}</p>
          </div>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-3">
        <Stat icon={<MessageSquare />} label="Posts" value={profile.postCount} />
        <Stat icon={<Trophy />} label="Reputation" value={profile.reputation} />
        <Stat icon={<CalendarDays />} label="Joined" value={new Date(profile.createdAt).getFullYear()} />
      </section>
    </div>
  );
}

function Stat({ icon, label, value }) {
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
