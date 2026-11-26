import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/useAuth";
import { useSocket } from "../context/useSocket";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { connected } = useSocket();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isActive = (path) => location.pathname === path;
  const workspaceLabel = user?.role === "agent" ? "Agent workspace" : user?.role === "admin" ? "Admin workspace" : "My tickets";
  const linkClass = (active) => `rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-orange-50 text-orange-800 dark:bg-stone-800 dark:text-orange-300" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white"}`;
  const closeMenu = () => setMobileOpen(false);
  const handleLogout = () => { closeMenu(); logout(); navigate("/"); };
  const links = <>
    <Link to="/" aria-current={isActive("/") ? "page" : undefined} onClick={closeMenu} className={linkClass(isActive("/"))}>Home</Link>
    <Link to="/about" aria-current={isActive("/about") ? "page" : undefined} onClick={closeMenu} className={linkClass(isActive("/about"))}>About</Link>
    {!user ? <>
      <Link to="/login" aria-current={isActive("/login") ? "page" : undefined} onClick={closeMenu} className={linkClass(isActive("/login"))}>Login</Link>
      <Link to="/register" aria-current={isActive("/register") ? "page" : undefined} onClick={closeMenu} className={linkClass(isActive("/register"))}>Register</Link>
    </> : <>
      <Link to={`/${user.role}`} onClick={closeMenu} className="rounded-lg bg-orange-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-800 dark:bg-orange-500 dark:text-stone-950 dark:hover:bg-orange-400">{workspaceLabel}</Link>
      <button type="button" onClick={handleLogout} className={linkClass(false)}>Log out</button>
    </>}
  </>;

  return <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 px-4 backdrop-blur dark:border-stone-700 dark:bg-stone-900/95 sm:px-6">
    <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-4">
      <Link to="/" aria-label="SyncBot home" className="flex shrink-0 items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-700 text-lg font-bold text-white dark:bg-orange-500 dark:text-stone-950">S</span>
        <span><span className="block text-lg font-bold tracking-tight text-stone-900 dark:text-stone-50">SyncBot</span><span className="hidden text-[11px] text-slate-500 dark:text-stone-400 sm:block">Customer support</span></span>
        {user && <span className={`h-2 w-2 rounded-full ${connected ? "bg-green-500" : "bg-amber-500"}`} title={connected ? "Real-time sync active" : "Connecting"} />}
      </Link>
      <div className="hidden items-center gap-1 md:flex">{links}</div>
      <div className="flex items-center gap-2">
        <ThemeToggle aria-label="Toggle theme" />
        <button type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)} className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800 md:hidden">{mobileOpen ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
    </div>
    {mobileOpen && <div className="mx-auto flex max-w-7xl flex-col gap-1 border-t border-slate-200 py-3 dark:border-stone-700 md:hidden">{links}</div>}
  </nav>;
}

export default Navbar;
