import Link from "next/link";
import { ArrowUpRight, ArrowRight, FileText, Wallet, Sparkles, Menu } from "lucide-react";

const products = [
  {
    number: "01",
    name: "Qualified Zone",
    category: "WORKSPACE UTILITIES",
    description: "A simpler way to work with your files. Convert, organize, and prepare documents in one focused workspace.",
    href: "https://qualified-zone.vercel.app",
    icon: FileText,
    tone: "lavender",
    status: "Available now",
    tags: ["PDF tools", "Image tools", "Document tools"],
    slug: "qualified-zone"
  },
  {
    number: "02",
    name: "Ruang Finansial",
    category: "PERSONAL FINANCE",
    description: "Bring more clarity to your everyday money. Track income, expenses, and your financial habits in one place.",
    href: "https://catatan-pengeluaran-xi.vercel.app",
    icon: Wallet,
    tone: "mint",
    status: "Available now",
    tags: ["Income & expenses", "Financial overview", "Transaction records"],
    slug: "ruang-finansial"
  }
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <Link href="/" className="brand"><span className="brand-mark">Q</span><span>qualified<span className="brand-dot">.</span></span></Link>
        <div className="nav-links"><a href="#products">Products</a><a href="#about">About</a></div>
        <a className="nav-cta" href="#products">Explore products <ArrowUpRight size={15}/></a>
        <a className="mobile-menu" aria-label="Explore products" href="#products"><Menu size={21}/></a>
      </nav>

      <section className="hero">
        <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
        <div className="hero-inner">
          <div className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT DIGITAL PRODUCTS</div>
          <h1>Useful tools.<br/><span>Thoughtfully made.</span></h1>
          <p className="hero-copy">A growing collection of digital products designed to make everyday work feel a little simpler.</p>
          <a href="#products" className="hero-link">Discover our products <span className="circle-arrow"><ArrowRight size={17}/></span></a>
          <div className="hero-bottom"><span>DESIGNED TO BE USEFUL</span><span>01 — 02 / PRODUCTS</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-window">
            <div className="art-top"><i/><i/><i/><span>qualified / workspace</span></div>
            <div className="art-content"><div className="art-sidebar"><b/><b/><b/><b/></div><div className="art-main"><div className="art-label">YOUR DIGITAL TOOLKIT</div><div className="art-heading">Make room<br/>for better work.</div><div className="art-bars"><i/><i/><i/></div><div className="art-chip">Q / 2026</div></div></div>
          </div>
          <div className="floating-card float-top"><span className="float-icon purple"><FileText size={17}/></span><span><b>Documents</b><small>Ready when you are</small></span><ArrowUpRight size={15}/></div>
          <div className="floating-card float-bottom"><span className="float-icon green"><Wallet size={17}/></span><span><b>Finances</b><small>Stay in control</small></span><ArrowUpRight size={15}/></div>
        </div>
      </section>

      <section className="intro-strip">
        <span>THE QUALIFIED COLLECTION</span>
        <p>Small details. Clear experiences. Tools that get out of your way.</p>
        <span>SCROLL TO EXPLORE ↓</span>
      </section>

      <section className="products section-wrap" id="products">
        <div className="section-heading">
          <div><div className="eyebrow dark"><span className="eyebrow-line"/> OUR PRODUCTS</div><h2>Made for real<br/>everyday moments.</h2></div>
          <p>Each product has its own purpose, built around one idea: make the things you do every day work better.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => {
            const Icon = product.icon;
            return <article className={`product-card ${product.tone}`} key={product.slug}>
              <div className="product-top"><span>{product.number} / PRODUCT</span><span className="product-status"><i/> {product.status}</span></div>
              <div className="product-visual"><div className="visual-glow"/><div className="product-icon"><Icon size={34} strokeWidth={1.5}/></div><div className="visual-ring ring-a"/><div className="visual-ring ring-b"/><span className="visual-word">{product.slug === "qualified-zone" ? "FILES / MADE SIMPLE" : "MONEY / IN FOCUS"}</span></div>
              <div className="product-info"><div className="product-category">{product.category}</div><h3>{product.name}</h3><p>{product.description}</p><div className="tag-row">{product.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="product-actions"><Link href={`/apps/${product.slug}`} className="text-link">Explore product <ArrowUpRight size={16}/></Link>{product.href ? <a className="launch-link" href={product.href} target="_blank" rel="noreferrer">Open app <ArrowUpRight size={15}/></a> : <span className="launch-muted">Link pending</span>}</div></div>
            </article>
          })}
        </div>
      </section>

      <section className="manifesto" id="about"><div className="manifesto-mark"><Sparkles size={22}/></div><div className="eyebrow"><span className="eyebrow-line"/> THE IDEA</div><h2>Technology should feel<br/><em>effortless.</em></h2><p>Qualified is a home for practical digital products. We care about the details, respect your time, and believe good tools should feel natural from the first click.</p><span className="manifesto-sign">QUALIFIED® — EST. 2026</span></section>

      <footer className="footer"><Link href="/" className="brand"><span className="brand-mark">Q</span><span>qualified<span className="brand-dot">.</span></span></Link><span>Independent digital products, thoughtfully made.</span><span>© 2026 QUALIFIED</span></footer>
    </main>
  );
}