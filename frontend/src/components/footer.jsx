import { Link } from "react-router-dom";

function Footer() {
  return <footer className="border-t border-slate-200 bg-white dark:border-stone-800 dark:bg-stone-950">
    <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
      <div><Link to="/" className="inline-flex items-center gap-2.5"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-700 font-bold text-white dark:bg-orange-500 dark:text-stone-950">S</span><span className="text-lg font-bold text-stone-900 dark:text-stone-50">SyncBot</span></Link><p className="mt-3 max-w-sm text-sm leading-6 text-slate-600 dark:text-stone-400">Customer support requests and conversations, organized in one place.</p></div>
      <div><h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">Explore</h2><div className="mt-3 flex flex-col items-start gap-2 text-sm text-slate-600 dark:text-stone-400"><Link className="hover:text-orange-700 dark:hover:text-orange-300" to="/">Home</Link><Link className="hover:text-orange-700 dark:hover:text-orange-300" to="/about">About</Link><Link className="hover:text-orange-700 dark:hover:text-orange-300" to="/login">Login</Link><Link className="hover:text-orange-700 dark:hover:text-orange-300" to="/register">Register</Link></div></div>
      <div><h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">Support workflow</h2><ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-stone-400"><li>Ticket management</li><li>Customer conversations</li><li>Request tracking</li></ul></div>
    </div>
    <div className="border-t border-slate-200 dark:border-stone-800"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-slate-500 dark:text-stone-500 sm:flex-row sm:justify-between sm:px-6"><p>© 2026 SyncBot. All rights reserved.</p><p>Customer support management</p></div></div>
  </footer>;
}

export default Footer;
