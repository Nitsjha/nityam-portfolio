"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { blogs } from "@/lib/blogs";
const filters = ["All", "Amazon Ads", "E-Commerce SEO", "AI Automation"] as const;
export default function BlogsPage() {
 const [active,setActive] = useState<(typeof filters)[number]>("All");
 const visible = useMemo(()=>active==="All"?blogs:blogs.filter(post=>post.category===active),[active]);
 return <main className="min-h-screen bg-[#050505] text-zinc-100">
  <section className="relative overflow-hidden border-b border-red-950/50 bg-[#050505] py-20 sm:py-24">
   <div className="pointer-events-none absolute inset-0 opacity-70" style={{backgroundImage:"linear-gradient(to right,rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.025) 1px,transparent 1px)",backgroundSize:"44px 44px"}}/>
   <div className="pointer-events-none absolute -right-24 -top-36 h-[520px] w-[620px] rounded-full bg-red-700/10 blur-[100px]"/>
   <div className="container relative"><p className="text-[10px] font-extrabold tracking-[.25em] text-red-400">FIELD NOTES / GROWTH INTELLIGENCE</p>
    <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">Ideas that turn <span className="crimson-metallic">execution into an edge.</span></h1>
    <p className="muted mt-6 max-w-2xl text-base leading-8">Practical thinking on marketplace advertising, e-commerce search architecture and AI-powered operations. Built for operators who care about the numbers and the customer experience.</p>
    <div className="mt-9 flex flex-wrap gap-2" aria-label="Filter articles by category">{filters.map(filter=><button key={filter} type="button" onClick={()=>setActive(filter)} aria-pressed={active===filter} className={"rounded-full border px-4 py-2 text-xs font-semibold transition "+(active===filter?"border-red-500 bg-red-600/15 text-red-200 shadow-[0_0_22px_rgba(220,38,38,.12)]":"border-red-950 bg-[#0a0a0a] text-zinc-400 hover:border-red-700 hover:text-white")}>{filter}</button>)}</div>
   </div>
  </section>
  <section className="container py-14 sm:py-20"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-[10px] font-bold tracking-[.22em] text-red-400">THE LIBRARY</p><h2 className="mt-2 text-3xl font-black">Published articles<span className="text-red-500">.</span></h2></div><span className="text-xs text-zinc-500">{visible.length} {visible.length===1?"article":"articles"}</span></div>
   <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{visible.map((post,index)=><article key={post.slug} className="group flex min-h-[360px] flex-col rounded-2xl border border-red-950/70 bg-gradient-to-br from-[#101012] to-[#070707] p-6 transition duration-300 hover:-translate-y-1 hover:border-red-600/70 hover:shadow-[0_18px_50px_rgba(127,29,29,.14)]">
    <div className="flex items-center justify-between gap-3"><span className="rounded-full border border-red-900/70 bg-red-950/30 px-3 py-1 text-[10px] font-bold text-red-300">{post.category}</span><span className="text-[10px] text-zinc-600">0{index+1} / {post.readMinutes} MIN READ</span></div>
    <h3 className="mt-7 text-xl font-bold leading-7 group-hover:text-red-100">{post.title}</h3><p className="mt-4 text-sm leading-7 text-zinc-400">{post.description}</p>
    <div className="mt-auto flex items-center justify-between border-t border-white/[.07] pt-5"><time className="text-[10px] text-zinc-600" dateTime={post.publishedAt}>{new Date(post.publishedAt+"T12:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</time><Link href={"/blogs/"+post.slug} className="text-xs font-bold text-red-400 transition group-hover:text-red-200">Read article ↗</Link></div>
   </article>)}</div>
  </section>
  <section className="container pb-20"><div className="rounded-2xl border border-red-900/50 bg-[radial-gradient(ellipse_at_90%_0%,rgba(220,38,38,.13),transparent_50%),#0a0a0a] p-7 sm:p-10"><p className="text-[10px] font-bold tracking-[.2em] text-red-400">TURN INSIGHT INTO ACTION</p><h2 className="mt-3 text-3xl font-black">Have a growth bottleneck worth solving?</h2><p className="muted mt-3 max-w-xl leading-7">Bring the numbers, the context and the constraints. We can map a practical next step.</p><a className="talk-button mt-6 inline-flex px-6 py-3" href="https://wa.me/919211960712?text=Hi%20Nityam%2C%20I%20would%20like%20to%20discuss%20a%20growth%20strategy." target="_blank" rel="noopener noreferrer">Discuss a strategy ↗</a></div></section>
 </main>;
}
