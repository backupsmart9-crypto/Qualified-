import Link from "next/link";
import { ArrowUpRight, ArrowRight, FileText, Wallet, Menu, Languages } from "lucide-react";

const products = [
  {
    name: "Qualified Zone",
    description: "Convert and manage PDFs, images, and documents in one place.",
    href: "https://qualified-zone.vercel.app",
    icon: FileText,
    tone: "blue",
    slug: "qualified-zone",
    type: "Files & documents"
  },
  {
    name: "Financial Qualified",
    description: "Record income and expenses, and keep track of your daily finances.",
    href: "https://catatan-pengeluaran-xi.vercel.app",
    icon: Wallet,
    tone: "green",
    slug: "ruang-finansial",
    type: "Personal finance"
  },
  {
    name: "English Qualified",
    description: "Build your English skills through guided learning and regular practice.",
    href: "https://english-qualified.vercel.app",
    icon: Languages,
    tone: "gold",
    slug: "english-qualified",
    type: "Language learning"
  }
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <Link href="/" className="brand"><span className="brand-mark">Q</span><span>qualified</span></Link>
        <div className="nav-links"><a href="#products">Products</a><a href="#about">About</a></div>
        <a className="nav-cta" href="#products">View products <ArrowUpRight size={15}/></a>
        <a className="mobile-menu" aria-label="View products" href="#products"><Menu size={21}/></a>
      </nav>

      <section className="hero">
        <div className="hero-inner">
          <p className="hero-kicker">A collection of useful apps</p>
          <h1>Good tools<br/>for everyday life.</h1>
          <p className="hero-copy">Explore simple digital tools made to help with everyday tasks, from managing documents to keeping your finances organised.</p>
          <a href="#products" className="hero-link">Explore the apps <span className="circle-arrow"><ArrowRight size={17}/></span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-card hero-art-blue"><FileText size={27}/><span>Documents</span></div>
          <div className="hero-art-card hero-art-green"><Wallet size={27}/><span>Finances</span></div>
          <div className="hero-art-card hero-art-gold"><Languages size={27}/><span>English</span></div>
          <div className="hero-art-caption">USEFUL APPS. ONE PLACE.</div>
        </div>
      </section>

      <section className="products section-wrap" id="products">
        <div className="section-heading">
          <div><p className="section-kicker">OUR APPS</p><h2>Choose what<br/>you need.</h2></div>
          <p>Three practical apps for different everyday needs.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => {
            const Icon = product.icon;
            return <article className={`product-card ${product.tone}`} key={product.slug}>
              <div className="product-visual"><div className="product-icon"><Icon size={32} strokeWidth={1.7}/></div></div>
              <div className="product-info">
                <p className="product-category">{product.type}</p>
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-actions">
                  <Link href={`/apps/${product.slug}`} className="text-link">Details <ArrowUpRight size={16}/></Link>
                  <a className="launch-link" href={product.href} target="_blank" rel="noreferrer">Open app <ArrowUpRight size={15}/></a>
                </div>
              </div>
            </article>
          })}
        </div>
      </section>

      <section className="about-section" id="about">
        <p className="section-kicker">ABOUT QUALIFIED</p>
        <h2>Useful by design.</h2>
        <p>Qualified brings practical digital tools together in one place. No clutter, just apps that help get things done.</p>
      </section>

      <footer className="footer"><Link href="/" className="brand"><span className="brand-mark">Q</span><span>qualified</span></Link><span>© 2026 Qualified</span></footer>
    </main>
  );
}
