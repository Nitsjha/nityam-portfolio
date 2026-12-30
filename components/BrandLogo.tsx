export default function BrandLogo({footer=false}:{footer?:boolean}) {
  return <img
    src="/brand-logo-full.svg"
    alt="Nityam Jha — Digital | E-Commerce | Growth"
    width={1200}
    height={430}
    className={footer ? "h-14 w-auto max-w-full object-contain" : "h-11 sm:h-12 w-auto max-w-[170px] object-contain"}
    decoding="async"
  />;
}
