import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText, Wallet, Languages, Check, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";

const data = {
  "qualified-zone": {
    name: "Qualified Zone",
    category: "WORKSPACE UTILITIES",
    intro: "Your files, handled with less friction.",
    description: "A practical workspace for everyday file tasks. Convert documents, work with PDFs, and prepare images through a focused set of tools.",
    features: ["PDF conversion and utilities", "Image conversion tools", "Document workflows", "A focused, easy-to-use interface"],
    href: "https://qualified-zone.vercel.app",
    icon: FileText,
    color: "lavender"
  },
  "ruang-finansial": {
    name: "Financial Qualified",
    category: "PERSONAL FINANCE",
    intro: "A clearer view of your money.",
    description: "A personal finance workspace designed to help organize everyday income and expenses, review transactions, and understand your financial activity.",
    features: ["Income and expense tracking", "Transaction records", "Personal finance overview", "A simpler way to review money activity"],
    href: "https://catatan-pengeluaran-xi.vercel.app",
    icon: Wallet,
    color: "mint"
  },
  "english-qualified": {
    name: "English Qualified",
    category: "LANGUAGE LEARNING",
    intro: "Make English part of your everyday routine.",
    description: "A learning space for building English skills through lessons and consistent practice.",
    features: ["Guided English learning", "Practice to build confidence", "A dedicated space for language study", "Learn at your own pace"],
    href: "https://english-qualified.vercel.app",
    icon: Languages,
    color: "lavender"
  }
};

export function generateStaticParams() {
  return Object.keys(data).map(slug => ({ slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const item = data[params.slug as keyof typeof data];
  if (!item) notFound();
  const Icon = item.icon;
  return <main className="detail-page">
    <nav className="nav"><Link href="/" className="brand"><span className="brand-mark">Q</span><span>qualified<span className="brand-dot">.</span></span></Link><Link href="/#products" className="back-link"><ArrowLeft size={16}/> All products</Link><span className="nav-spacer"/></nav>
    <section className={`detail-hero ${item.color}`}>
      <div className="detail-copy"><div className="eyebrow dark"><span className="eyebrow-line"/> {item.category}</div><h1>{item.name}<span>.</span></h1><h2>{item.intro}</h2><p>{item.description}</p>{item.href ? <a href={item.href} target="_blank" rel="noreferrer" className="detail-cta">Open application <ArrowUpRight size={17}/></a> : <span className="detail-pending">Application link will be connected</span>}</div>
      <div className="detail-art"><div className="detail-orbit orbit-one"/><div className="detail-orbit orbit-two"/><div className="detail-icon"><Icon size={66} strokeWidth={1.2}/></div><div className="detail-spark"><Sparkles size={18}/></div><span className="detail-art-caption">A QUALIFIED PRODUCT / 2026</span></div>
    </section>
    <section className="detail-features"><div><div className="eyebrow dark"><span className="eyebrow-line"/> WHAT IT DOES</div><h2>Designed around<br/>what matters.</h2></div><div className="feature-list">{item.features.map((feature, i) => <div className="feature-row" key={feature}><span>0{i+1}</span><p>{feature}</p><Check size={17}/></div>)}</div></section>
    <footer className="footer"><Link href="/" className="brand"><span className="brand-mark">Q</span><span>qualified<span className="brand-dot">.</span></span></Link><span>Independent digital products, thoughtfully made.</span><span>© 2026 QUALIFIED</span></footer>
  </main>;
}