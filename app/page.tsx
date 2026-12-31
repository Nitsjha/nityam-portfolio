"use client";

import Link from "next/link";
import { useState } from "react";
import { InquiryForm, Reveal } from "@/components/site";

const stats = [["-20%", "ACoS improvement*"], ["+25%", "Ad sales growth*"], ["200+", "SKUs managed*"], ["+15%", "CTR uplift*"]];
const services = [["Amazon & Marketplace PPC", "Campaign audits, keyword strategy, bid optimization and profitable scaling."], ["Performance Marketing", "Meta and Google campaigns focused on efficient customer acquisition."], ["Marketplace SEO & Listings", "Keyword-led titles, bullets, A+ content and conversion improvements."], ["Shopify & Web Development", "Responsive storefronts, landing pages and conversion-focused experiences."]];
const CLIENT_REVIEWS = [
  {name:"Forsooth Decors",role:"Amazon E-Commerce & Social Media Client",initials:"FD",quote:"Nityam handles both our social media presence and complete Amazon e-commerce operations for Forsooth Decors. His structured approach to product listings and brand positioning has given us consistent traction in home decor.",url:"https://www.amazon.in/dp/B0HK62GJKC"},
  {name:"Balvinder Chawla",role:"Meta Ads & Lead Generation Client",initials:"BC",quote:"We struggled with high CPL on Facebook and Instagram ads before working with Nityam. He restructured our ad funnels and creatives, bringing down our cost per lead significantly within the first month."},
  {name:"Kartik Jain",role:"Website Development Client",initials:"KJ",quote:"Nityam built our fast, mobile-first business website from scratch. The layout is super clean, loads quickly, and our direct inquiries have noticeably improved since launch."},
  {name:"Pardeep Jaiswal",role:"Amazon PPC & Listing SEO Client",initials:"PJ",quote:"Our Amazon ad spend was eating into margins until Nityam optimized our keyword bids, backend search terms, and A+ content. Our ACOS dropped while organic visibility went up."},
  {name:"Dilip Joshi",role:"Google Ads & Performance Client",initials:"DJ",quote:"Very analytical and transparent with reporting. Nityam set up our Google Search and Shopping campaigns with proper conversion tracking, helping us scale profitable orders."},
  {name:"Arjun Shrivastav",role:"Social Media & Reels Strategy Client",initials:"AS",quote:"From content calendars to performance-focused Instagram reels, Nityam gave our brand page a cohesive identity and steady organic engagement growth."},
  {name:"Shivam Mishra",role:"Shopify E-Commerce Store Client",initials:"SM",quote:"Nityam handled our entire Shopify store development, payment gateway integration, and product catalog setup smoothly. Everything was delivered on time with zero technical glitches."},
  {name:"Neha Chauhan",role:"Instagram Growth & Paid Social Client",initials:"NC",quote:"Working with Nityam took the guesswork out of our social media marketing. His audience targeting and ad copy improvements helped us turn profile visits into real paying customers."},
  {name:"Sakshi Jha",role:"Brand Website & SEO Client",initials:"SJ",quote:"Clean design, responsive pages, and solid on-page SEO fundamentals. Nityam understood our brand tone quickly and delivered a website that looks truly executive."},
  {name:"Rohan Malhotra",role:"Amazon Account Management Client",initials:"RM",quote:"End-to-end marketplace support—from catalog hygiene and brand store design to sponsored ads. Reliable execution and clear weekly performance updates."}
];

function BrandGrowthEstimator() {
  const [spend, setSpend] = useState(50000);
  const [revenue, setRevenue] = useState(200000);
  const roas = revenue / spend;
  const openPlan = () => {
    const message = `Hi Nityam, I'd like a custom brand growth plan. Monthly ad spend: ₹${spend.toLocaleString("en-IN")}. Monthly revenue: ₹${revenue.toLocaleString("en-IN")}. Current ROAS: ${roas.toFixed(2)}x.`;
    window.open("https://wa.me/919211960712?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  };
  return <section className="section container">
    <div className="estimator-shell grid gap-8 p-6 sm:p-9 md:grid-cols-[1fr_.8fr]">
      <div><p className="eyebrow">Plan your next move</p><h2 className="mt-3 text-3xl font-bold">Brand Growth Estimator.</h2><p className="muted mt-3 max-w-xl leading-7">Explore the relationship between monthly ad investment and revenue. Use this as a planning conversation starter, not a forecast or guarantee.</p>
        <div className="mt-8 space-y-7">
          <label className="block"><span className="flex justify-between gap-4 text-sm"><span className="text-zinc-300">Monthly ad spend</span><strong className="text-white">₹{spend.toLocaleString("en-IN")}</strong></span><input aria-label="Monthly ad spend" className="growth-slider mt-4 w-full" type="range" min="10000" max="500000" step="5000" value={spend} onChange={e=>setSpend(Number(e.target.value))}/><span className="mt-1 flex justify-between text-xs text-zinc-600"><span>₹10K</span><span>₹5L</span></span></label>
          <label className="block"><span className="flex justify-between gap-4 text-sm"><span className="text-zinc-300">Monthly revenue</span><strong className="text-white">₹{revenue.toLocaleString("en-IN")}</strong></span><input aria-label="Monthly revenue" className="growth-slider mt-4 w-full" type="range" min="25000" max="2500000" step="25000" value={revenue} onChange={e=>setRevenue(Number(e.target.value))}/><span className="mt-1 flex justify-between text-xs text-zinc-600"><span>₹25K</span><span>₹25L</span></span></label>
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-black/40 p-6">
        <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-zinc-500">Your current snapshot</p><p className="mt-5 text-5xl font-black tracking-tight text-white">{roas.toFixed(2)}<span className="ml-1 text-2xl text-red-400">x</span></p><p className="mt-2 text-sm text-zinc-400">Revenue / ad spend (ROAS)</p><div className="mt-7 grid grid-cols-2 gap-3"><div className="rounded-xl border border-white/10 bg-white/[.03] p-3"><p className="text-xs text-zinc-500">Ad spend</p><p className="mt-1 font-semibold">₹{spend.toLocaleString("en-IN")}</p></div><div className="rounded-xl border border-white/10 bg-white/[.03] p-3"><p className="text-xs text-zinc-500">Revenue</p><p className="mt-1 font-semibold">₹{revenue.toLocaleString("en-IN")}</p></div></div></div>
        <button onClick={openPlan} className="btn mt-8 w-full">Get Custom Plan on WhatsApp ↗</button>
      </div>
    </div>
  </section>;
}

function HeroSparkline() {
  return <svg className="mt-7 h-16 w-full overflow-visible" viewBox="0 0 440 70" fill="none" role="img" aria-label="Decorative rising performance trend line">
    <defs><linearGradient id="spark" x1="0" y1="0" x2="440" y2="0"><stop stopColor="#991B1B"/><stop offset="1" stopColor="#EF4444"/></linearGradient></defs>
    <path d="M2 58 C35 55 42 40 72 45 S110 54 137 35 S177 42 202 29 S242 34 266 21 S310 31 337 16 S390 21 438 4" stroke="url(#spark)" strokeWidth="3" strokeLinecap="round" className="sparkline-path"/>
    <path d="M2 58 C35 55 42 40 72 45 S110 54 137 35 S177 42 202 29 S242 34 266 21 S310 31 337 16 S390 21 438 4 L438 70 L2 70Z" fill="url(#spark)" opacity=".09"/>
  </svg>;
}

export default function Home() {
  return <main>
    <section className="hero-depth relative isolate overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10"/>
      <div className="hero-glow pointer-events-none absolute -right-24 -top-24 -z-10 h-[560px] w-[760px]"/>
      <div className="container grid min-h-[690px] items-center gap-12 py-20 md:grid-cols-[1.1fr_.9fr]">
        <div><p className="eyebrow">E-commerce growth · Performance marketing</p><h1 className="mt-5 text-5xl font-black leading-tight md:text-7xl">Turn digital presence into <span className="crimson-metallic">measurable growth.</span></h1><p className="muted mt-7 max-w-xl text-lg leading-8">I’m Nityam Jha, an e-commerce growth specialist helping brands make smarter marketplace, advertising and digital decisions.</p><div className="mt-9 flex flex-wrap items-center gap-3"><a className="talk-button" href="https://wa.me/919211960712?text=Hi" target="_blank" rel="noopener noreferrer">Let’s Talk <span className="text-red-500">↗</span></a><Link className="btn border border-zinc-600 bg-transparent text-white" href="/resume">View resume</Link></div></div>
        <div className="performance-card glass rounded-3xl p-6 sm:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-semibold tracking-[.2em] text-zinc-400">NJ / GROWTH SNAPSHOT</p><span className="status-pill"><span className="status-dot"/>Accepting New Brands</span></div><h2 className="mt-4 text-2xl font-bold">Performance overview</h2><div className="mt-7 grid grid-cols-2 gap-3">{stats.map(([v,l])=><div className="card" key={l}><p className="text-3xl font-black text-red-400">{v}</p><p className="muted mt-2 text-sm">{l}</p></div>)}</div><HeroSparkline/></div>
      </div>
    </section>
    <div className="marquee-wrap" aria-label="Services and capabilities"><div className="marquee-track"><span>AMAZON ADS &amp; PPC <b>•</b> SHOPIFY PLUS <b>•</b> META PERFORMANCE <b>•</b> GOOGLE ADS <b>•</b> FLIPKART SCALING <b>•</b> NEXT.JS WEB ARCHITECTURE <b>•</b> AI AUTOMATION <b>•</b>&nbsp;</span><span aria-hidden="true">AMAZON ADS &amp; PPC <b>•</b> SHOPIFY PLUS <b>•</b> META PERFORMANCE <b>•</b> GOOGLE ADS <b>•</b> FLIPKART SCALING <b>•</b> NEXT.JS WEB ARCHITECTURE <b>•</b> AI AUTOMATION <b>•</b>&nbsp;</span></div></div>
    <section className="section border-y border-white/5 bg-zinc-950/60"><div className="container"><p className="eyebrow">What I do</p><h2 className="mt-3 text-4xl font-bold">Growth built on the details.</h2><div className="mt-9 grid gap-4 md:grid-cols-2">{services.map(([t,d],i)=><Reveal key={t}><article className="card h-full"><p className="text-red-400">0{i+1}</p><h3 className="mt-4 text-xl font-bold">{t}</h3><p className="muted mt-3 leading-7">{d}</p></article></Reveal>)}</div><Link href="/services" className="mt-7 inline-block text-red-400">Explore services →</Link></div></section>
    <BrandGrowthEstimator/>
    <section className="section container"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Client feedback</p><h2 className="mt-3 text-4xl font-bold">What clients say.</h2><p className="muted mt-3 max-w-2xl">Feedback across marketplace growth, paid media, social and web projects.</p></div><span className="text-xs text-zinc-500">10 client feedback entries</span></div><div className="reviews-track mt-8">{CLIENT_REVIEWS.map(review=><article key={review.name} className="review-card"><div className="text-lg tracking-[.18em] text-amber-400" aria-label="Five stars">★★★★★</div><blockquote className="mt-4 min-h-[132px] text-sm leading-7 text-zinc-300">“{review.quote}”</blockquote><div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-red-500/40 bg-red-950/60 text-xs font-bold text-red-200">{review.initials}</span><div><p className="text-sm font-semibold text-white">{review.name}</p><p className="mt-1 text-xs leading-5 text-zinc-500">{review.role}</p></div></div>{review.url&&<a href={review.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-xs font-semibold text-red-300 transition hover:text-white">View Storefront ↗</a>}</article>)}</div><p className="mt-4 text-xs leading-5 text-zinc-500">Review copy and client attributions are supplied by the portfolio owner. Please publish these testimonials only with each client’s approval; this page does not independently verify them.</p></section>
    <section className="section container grid gap-8 md:grid-cols-2"><div><p className="eyebrow">Experience</p><h2 className="mt-3 text-3xl font-bold">Hands-on, execution-first.</h2><div className="mt-7 space-y-5">{[["Digital Marketing Executive","Oaky Web Pvt. Ltd. · May 2024 – Present"],["Business Development Manager","NCRX Tech Marketing & Solution · Nov 2023 – Mar 2024"],["Digital Marketing Intern","Smile Foundation · Apr 2023 – Oct 2023"]].map(([a,b])=><div className="border-l border-red-500 pl-5" key={a}><b>{a}</b><p className="muted mt-1 text-sm">{b}</p></div>)}</div></div><div className="card"><p className="eyebrow">Tools &amp; platforms</p><h2 className="mt-3 text-2xl font-bold">The working toolkit.</h2><p className="muted mt-4 leading-8">Amazon Seller Central · Amazon Ads · Helium 10 · Jungle Scout · Keepa · Meta Ads Manager · Google Ads · GA4 · Ahrefs · Shopify · HTML · CSS · JavaScript</p><Link href="/resume" className="mt-8 inline-block text-red-400">Explore my background →</Link></div></section>
    <section className="container section"><div className="card flex flex-col items-start justify-between gap-5 md:flex-row md:items-center"><h2 className="text-3xl font-bold">Let’s make the next move count.</h2><a className="talk-button" href="https://wa.me/919211960712?text=Hi" target="_blank" rel="noopener noreferrer">Let’s Talk <span className="text-red-500">↗</span></a></div></section>
    <section className="container section"><p className="eyebrow">Project enquiry</p><h2 className="mt-3 text-3xl font-bold">Tell me what you’re looking to grow.</h2><div className="mt-8 max-w-2xl"><InquiryForm/></div></section>
  </main>;
}
