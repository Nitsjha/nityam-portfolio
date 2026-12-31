export default function BrandLogo({footer=false}:{footer?:boolean}) {
  return <img
    src="/Nityam%20Jha.jpeg"
    alt="Nityam Jha — Digital | E-Commerce | Growth"
    width={1200}
    height={430}
    className={footer ? "h-14 w-auto object-contain mix-blend-lighten" : "h-12 sm:h-14 w-auto object-contain mix-blend-lighten"}
    decoding="async"
  />;
}
