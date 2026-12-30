"use client";
import Link from "next/link";
import {motion} from "framer-motion";
const links=[["Home","/"],["Services","/services"],["Resume","/resume"],["Contact","/contact"]];
export function Nav(){return <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl"><nav className="container flex h-16 items-center justify-between"><Link href="/" className="text-xl font-black">NJ<span className="text-emerald-400">.</span></Link><div className="flex gap-5 text-sm text-zinc-300">{links.map(([n,u])=><Link key={u} href={u} className="hover:text-emerald-300">{n}</Link>)}</div></nav></header>}
export function Footer(){return <footer className="border-t border-white/10 py-8 text-center text-sm text-zinc-500">© {new Date().getFullYear()} Nityam Jha · Noida, India</footer>}
export function Reveal({children}:{children:React.ReactNode}){return <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>{children}</motion.div>}
