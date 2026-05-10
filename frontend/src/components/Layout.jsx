import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { LogOut, Moon, Plus, Search, Shield, Sun, UserRound } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

export function Layout() {
  const { user, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function submitSearch(event) {
    event.preventDefault();
    navigate(query.trim() ? `/?search=${encodeURIComponent(query.trim())}` : "/");
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
              Threadly
            </Link>
            <button className="btn-secondary px-3 sm:hidden" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          <form onSubmit={submitSearch} className="relative min-w-0 flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute left-3 top-2.5 text-slate-400" size={18} />
            <input className="pl-10" placeholder="Search discussions" value={query} onChange={(event) => setQuery(event.target.value)} />
          </form>
          <nav className="flex items-center gap-2 overflow-x-auto">
            <button className="btn-secondary hidden px-3 sm:inline-flex" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {user ? (
              <>
                <NavLink to="/new" className="btn-primary">
                  <Plus size={18} /> Post
                </NavLink>
                {isAdmin && (
                  <NavLink to="/admin" className="btn-secondary px-3" aria-label="Admin">
                    <Shield size={18} />
                  </NavLink>
                )}
                <NavLink to={`/u/${user.username}`} className="btn-secondary px-3" aria-label="Profile">
                  <UserRound size={18} />
                </NavLink>
                <button className="btn-secondary px-3" onClick={() => logout()} aria-label="Log out">
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn-secondary">
                  Log in
                </NavLink>
                <NavLink to="/register" className="btn-primary">
                  Join
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
