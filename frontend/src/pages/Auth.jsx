import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export function Auth({ mode }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const { login, register, loading } = useAuth();
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" });

  async function submit(event) {
    event.preventDefault();
    if (isRegister) await register(form);
    else await login({ email: form.email, password: form.password });
    navigate("/");
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1fr_0.9fr]">
      <section className="py-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">Secure access</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight">{isRegister ? "Create your forum identity." : "Welcome back to the discussion."}</h1>
        <p className="muted mt-4 max-w-xl leading-7">
          Sign in to create posts, follow conversations, reply to members, and keep a profile with activity history.
        </p>
      </section>
      <form onSubmit={submit} className="panel space-y-4 p-6">
        {isRegister && (
          <>
            <label className="block text-sm font-semibold">Name<input className="mt-1" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label>
            <label className="block text-sm font-semibold">Username<input className="mt-1" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} required /></label>
          </>
        )}
        <label className="block text-sm font-semibold">Email<input className="mt-1" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label>
        <label className="block text-sm font-semibold">Password<input className="mt-1" type="password" minLength="8" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required /></label>
        <button className="btn-primary w-full" disabled={loading}>{isRegister ? "Create account" : "Log in"}</button>
        <p className="text-center text-sm muted">
          {isRegister ? "Already a member?" : "New here?"}{" "}
          <Link className="font-semibold text-teal-700 dark:text-teal-400" to={isRegister ? "/login" : "/register"}>
            {isRegister ? "Log in" : "Create account"}
          </Link>
        </p>
      </form>
    </div>
  );
}
