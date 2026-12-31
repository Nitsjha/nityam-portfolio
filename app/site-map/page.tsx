import Link from "next/link";

type SitemapItem = { label: string; href: string; external?: boolean };
type SitemapGroup = { title: string; items: SitemapItem[] };

const groups: SitemapGroup[] = [
  {
    title: "Core Pages",
    items: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Resume", href: "/resume" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Growth & Marketplace Capabilities",
    items: [
      { label: "Amazon Ads & PPC Management", href: "/services" },
      { label: "Flipkart Seller Scaling", href: "/services" },
      { label: "Shopify Plus & D2C Development", href: "/services" },
      { label: "Meta & Google Performance Ads", href: "/services" },
      { label: "Next.js Web Architecture & AI Automation", href: "/services" },
    ],
  },
  {
    title: "Featured Brand Proof & Socials",
    items: [
      { label: "Forsooth Decors — Amazon Storefront", href: "https://www.amazon.in/dp/B0HK62GJKC", external: true },
      { label: "Direct WhatsApp Consultation", href: "https://wa.me/919211960712?text=Hi", external: true },
    ],
  },
  {
    title: "Technical & Search Endpoints",
    items: [
      { label: "XML Sitemap", href: "/sitemap.xml" },
      { label: "Robots.txt", href: "/robots.txt" },
    ],
  },
];

export const metadata = {
  title: "HTML Sitemap | Nityam Jha",
  description: "Explore the pages, growth capabilities, featured links and technical endpoints of Nityam Jha's portfolio.",
};

export default function SiteMapPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <section className="container py-20 sm:py-24">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-red-500">Navigate the portfolio</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Website <span className="text-red-500">Sitemap.</span></h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400">A clear guide to core pages, marketplace growth capabilities, featured links and technical search resources.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {groups.map((group, index) => (
            <section key={group.title} className="rounded-2xl border border-white/10 bg-[#0b0b0d] p-6 transition-colors hover:border-red-900/70">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 text-sm font-semibold text-red-400">0{index + 1}</span>
                <h2 className="text-sm font-semibold leading-5 text-zinc-100">{group.title}</h2>
              </div>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-3 text-sm leading-6 text-zinc-400 transition-colors hover:text-white">
                        <span>{item.label}</span><span aria-hidden="true" className="text-red-500">↗</span>
                      </a>
                    ) : (
                      <Link href={item.href} className="group flex items-start justify-between gap-3 text-sm leading-6 text-zinc-400 transition-colors hover:text-white">
                        <span>{item.label}</span><span aria-hidden="true" className="text-red-500">↗</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/10 pt-7 text-sm text-zinc-500">
          <span>Need help choosing a growth direction?</span>
          <a href="https://wa.me/919211960712?text=Hi" target="_blank" rel="noopener noreferrer" className="font-medium text-red-400 transition-colors hover:text-red-300">Talk directly on WhatsApp ↗</a>
        </div>
      </section>
    </main>
  );
}
