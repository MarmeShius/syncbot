import { Link } from "react-router-dom";
import { ArrowRight, Check, Clock3, Headset, LifeBuoy, MessageCircle, PackageCheck, ShieldCheck, TicketCheck, UsersRound, Zap } from "lucide-react";

const tickets = [
  { initials: "JM", name: "Jordan Miller", subject: "Help with my recent order", priority: "Medium", status: "In progress", tone: "blue", preview: "I can help check the latest update on your request." },
  { initials: "AL", name: "Alex Lee", subject: "Question about account access", priority: "High", status: "Open", tone: "orange", preview: "Thanks for letting us know. We’re looking into this." },
  { initials: "SR", name: "Sam Rivera", subject: "Product information request", priority: "Low", status: "Resolved", tone: "green", preview: "Your question has been answered by the support team." },
];
const features = [
  { title: "Ticket management", text: "Keep customer requests organized from the first message through resolution.", icon: TicketCheck },
  { title: "Customer communication", text: "Keep replies, attachments, and updates together in the ticket conversation.", icon: MessageCircle },
  { title: "Support operations", text: "Give agents and administrators a clear view of the work that needs attention.", icon: UsersRound },
  { title: "Request tracking", text: "Let customers follow ticket status and see responses in their portal.", icon: PackageCheck },
];
const steps = [
  { title: "A customer submits a request", text: "Customers describe the issue and include the details the team needs.", icon: MessageCircle },
  { title: "The support team responds", text: "Agents review the ticket, communicate, and keep its status current.", icon: Headset },
  { title: "The customer follows progress", text: "Replies and resolution updates stay connected to the request.", icon: Check },
];

function Home() {
  return <main className="overflow-hidden bg-white text-stone-900 dark:bg-stone-950 dark:text-stone-100">
    <section className="relative border-b border-slate-200 bg-[#fffaf5] dark:border-stone-800 dark:bg-stone-900">
      <div className="landing-container grid items-center gap-12 py-16 sm:py-20 lg:min-h-[650px] lg:grid-cols-[.88fr_1.12fr] lg:gap-14 lg:py-24">
        <div className="home-reveal">
          <span className="section-kicker">Customer support platform</span>
          <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-.045em] text-stone-950 sm:text-5xl xl:text-6xl dark:text-stone-50">Customer support, <span className="text-orange-700 dark:text-orange-400">without the complexity.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-stone-300">Manage customer requests, organize support tickets, and keep every conversation connected with SyncBot.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/register" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-orange-700 px-5 font-semibold text-white transition hover:bg-orange-800 dark:bg-orange-500 dark:text-stone-950 dark:hover:bg-orange-400">Get started <ArrowRight size={17} /></Link>
            <Link to="/about" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 font-semibold text-stone-800 transition hover:border-orange-300 hover:bg-orange-50 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800">Learn more <ArrowRight size={17} /></Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-600 dark:text-stone-300">{["Organized tickets", "Easy communication", "Request tracking"].map((item) => <span key={item} className="inline-flex items-center gap-2"><Check size={16} className="text-orange-700 dark:text-orange-400" />{item}</span>)}</div>
        </div>
        <SupportIllustration />
      </div>
    </section>

    <section className="border-b border-slate-200 bg-white py-14 dark:border-stone-800 dark:bg-stone-950 sm:py-16">
      <div className="landing-container grid items-center gap-8 lg:grid-cols-[.7fr_1.3fr]">
        <div><span className="section-kicker">A clearer support workflow</span><h2 className="mt-4 text-3xl font-semibold tracking-tight">See every request in context.</h2><p className="mt-3 leading-7 text-slate-600 dark:text-stone-300">Tickets, customer details, priorities, and replies stay together for the support team.</p></div>
        <TicketPreview />
      </div>
    </section>

    <section className="py-16 sm:py-20">
      <div className="landing-container">
        <div className="max-w-xl"><span className="section-kicker">Built for everyday support</span><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Everything stays connected.</h2><p className="mt-3 leading-7 text-slate-600 dark:text-stone-300">A clear, consistent workflow for customers, support agents, and administrators.</p></div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{features.map(({ title, text, icon: Icon }) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 dark:border-stone-700 dark:bg-stone-900"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-800 dark:bg-stone-800 dark:text-orange-300"><Icon size={20} strokeWidth={1.8} /></span><h3 className="mt-4 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-stone-300">{text}</p></article>)}</div>
      </div>
    </section>

    <section className="border-y border-slate-200 bg-slate-50 py-16 dark:border-stone-800 dark:bg-stone-900/70 sm:py-20">
      <div className="landing-container"><div className="mx-auto max-w-2xl text-center"><span className="section-kicker">How it works</span><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">A straightforward path to resolution.</h2></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{steps.map(({ title, text, icon: Icon }, index) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-stone-700 dark:bg-stone-900"><span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-800 dark:bg-stone-800 dark:text-orange-300"><Icon size={20} /></span><p className="mt-5 text-xs font-semibold uppercase tracking-wider text-orange-800 dark:text-orange-300">Step 0{index + 1}</p><h3 className="mt-2 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-stone-300">{text}</p></article>)}</div>
      </div>
    </section>

    <section className="px-4 py-16 sm:py-20"><div className="landing-container rounded-2xl bg-stone-900 px-6 py-12 text-center text-white dark:bg-stone-800 sm:px-12 sm:py-14"><span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-orange-300"><LifeBuoy size={22} /></span><h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">Ready to improve your customer support?</h2><p className="mx-auto mt-3 max-w-xl leading-7 text-stone-300">Create an account to submit requests and keep support updates in one place.</p><Link to="/register" className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 font-semibold text-white transition hover:bg-orange-500">Register now <ArrowRight size={17} /></Link></div></section>
  </main>;
}

function TicketPreview() {
  return <div className="home-reveal home-reveal-late min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_20px_60px_-36px_rgba(41,37,36,.35)] dark:border-stone-700 dark:bg-stone-900">
    <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-orange-600 px-4 py-3 text-white sm:px-5"><div className="flex items-center gap-2"><Headset size={18} /><span className="text-sm font-semibold">Support inbox</span></div><span className="rounded-md bg-white/15 px-2.5 py-1 text-xs">All tickets</span></div>
    <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 dark:border-stone-700 sm:px-5"><div><p className="text-sm font-semibold">Recent requests</p><p className="mt-0.5 text-xs text-slate-500 dark:text-stone-400">Customer conversations in one place</p></div><span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-stone-400"><span className="h-2 w-2 rounded-full bg-green-500" />Updated</span></div>
    <div className="divide-y divide-slate-100 dark:divide-stone-800">{tickets.map((ticket) => <div key={ticket.initials} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-4 sm:px-5"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600 dark:bg-stone-800 dark:text-stone-300">{ticket.initials}</span><div className="min-w-0"><div className="flex flex-wrap items-center gap-x-2 gap-y-1"><span className="text-sm font-semibold">{ticket.subject}</span><span className="text-xs text-slate-500 dark:text-stone-400">{ticket.name}</span></div><p className="mt-1 truncate text-xs text-slate-500 dark:text-stone-400">{ticket.preview}</p></div><div className="hidden items-end gap-2 sm:flex sm:flex-col"><span className={`rounded-md px-2 py-1 text-[11px] font-medium ${ticket.tone === "orange" ? "bg-orange-50 text-orange-800 dark:bg-orange-950 dark:text-orange-300" : ticket.tone === "green" ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300" : "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"}`}>{ticket.status}</span><span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-stone-400"><Zap size={12} />{ticket.priority}</span></div></div>)}</div>
    <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-3 dark:border-stone-700 dark:bg-stone-950"><span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-stone-400"><Clock3 size={14} />Ticket activity</span><span className="text-xs font-medium text-orange-800 dark:text-orange-300">View conversations <ArrowRight className="ml-1 inline" size={13} /></span></div>
  </div>;
}

function SupportIllustration() {
  return <div className="home-reveal home-reveal-late relative mx-auto w-full max-w-[540px] rounded-2xl bg-orange-100/70 p-4 dark:bg-stone-800 sm:p-7" role="img" aria-label="Illustration of a customer speaking with a support agent">
    <div className="absolute right-7 top-8 h-40 w-40 rounded-full bg-orange-200/80 dark:bg-stone-700 sm:h-56 sm:w-56" />
    <div className="absolute bottom-6 left-6 h-28 w-28 rounded-full bg-amber-200/70 dark:bg-stone-700 sm:h-36 sm:w-36" />
    <svg viewBox="0 0 520 390" className="relative z-10 mx-auto w-full" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="262" cy="354" rx="195" ry="16" fill="#b45309" fillOpacity=".12" />
      <rect x="81" y="49" width="138" height="132" rx="12" fill="#fff" stroke="#ea580c" strokeWidth="4" />
      <rect x="81" y="49" width="138" height="20" rx="10" fill="#f97316" />
      <rect x="96" y="83" width="108" height="82" rx="8" fill="#fff7ed" />
      <circle cx="151" cy="112" r="25" fill="#f3c7a6" />
      <path d="M126 110c1-19 11-30 26-30 15 0 24 12 25 29-9-6-17-9-26-9-10 0-18 3-25 10Z" fill="#292524" />
      <path d="M119 164c3-22 15-35 32-35s29 13 32 35h-64Z" fill="#ea580c" />
      <path d="M336 176c0-41 29-72 68-72s69 31 69 72v86H336v-86Z" fill="#fb923c" />
      <circle cx="402" cy="170" r="40" fill="#e9b996" />
      <path d="M362 168c1-29 16-46 41-46 24 0 38 17 40 43-13-8-25-12-41-12-16 0-28 4-40 15Z" fill="#292524" />
      <path d="M389 176h.1m26 0h.1" stroke="#57534e" strokeWidth="4" strokeLinecap="round" />
      <path d="M393 191c5 5 13 5 18 0" stroke="#9a5b4b" strokeWidth="3" strokeLinecap="round" />
      <path d="M365 217c9-16 21-24 38-24s31 8 39 24l20 107H347l18-107Z" fill="#292524" />
      <path d="m386 202 16 20 17-20" fill="#fff7ed" />
      <path d="m375 253-23 68m79-68 15 68" stroke="#e9b996" strokeWidth="14" strokeLinecap="round" />
      <rect x="268" y="254" width="190" height="13" rx="6" fill="#b45309" />
      <path d="M282 267v70m157-70v70" stroke="#9a4307" strokeWidth="9" strokeLinecap="round" />
      <path d="M322 251h80l-10-55h-60l-10 55Z" fill="#292524" />
      <rect x="328" y="202" width="68" height="45" rx="4" fill="#dbeafe" />
      <path d="M245 105h49a8 8 0 0 1 8 8v29a8 8 0 0 1-8 8h-26l-15 13v-13h-8a8 8 0 0 1-8-8v-29a8 8 0 0 1 8-8Z" fill="#fff" />
      <path d="M258 121h28m-28 11h19" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
      <path d="M62 228c16-5 29-1 38 13m-28-32c13-2 23 2 30 11" stroke="#ea580c" strokeWidth="8" strokeLinecap="round" />
      <path d="M183 315c-7-18-7-37 1-57m0 57c-15-13-24-28-28-46m28 46c13-13 20-29 22-48" stroke="#b45309" strokeWidth="8" strokeLinecap="round" />
      <path d="M164 315h40l-4 35h-32l-4-35Z" fill="#f97316" />
      <path d="M315 89h.1" stroke="#b45309" strokeWidth="17" strokeLinecap="round" />
      <path d="M279 72h.1" stroke="#b45309" strokeWidth="12" strokeLinecap="round" />
      <circle cx="470" cy="103" r="18" fill="#fff7ed" /><path d="m470 93 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="#b45309" />
    </svg>
  </div>;
}

export default Home;
