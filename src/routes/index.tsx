import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, ArrowRight, BookOpen, Check, ChevronRight, Download, Feather, Moon, ShieldCheck, Sparkles, Sunrise } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import courtyard from "@/assets/tasneem-courtyard.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Tasneem Premium — A little closer, every day" },
    { name: "description", content: "Make room for what matters with Tasneem. Explore monthly and yearly Premium plans, prayer times, Quran and Sunnah for iOS and Android." },
    { property: "og:title", content: "Tasneem Premium — A little closer, every day" },
    { property: "og:description", content: "Your daily companion for prayer, Quran and Sunnah. Discover Tasneem Premium." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const stores = { apple: "https://apps.apple.com/us/app/tasneem/id6768175192", google: "https://play.google.com/store/apps/details?id=com.jalaldevs.tasneem" };
const features = [
  { id: "athan", name: "Athan", icon: Sunrise, label: "MAKE TIME FOR PRAYER", title: "A gentle reminder.\nA deeper connection.", description: "Stay connected to your daily prayers, wherever life takes you. Accurate prayer times and beautiful Adhan notifications help you make space for what matters.", highlights: ["Prayer times tailored to your location", "Beautiful Adhan audio notifications", "Multiple authentic calculation methods"] },
  { id: "quran", name: "Quran", icon: BookOpen, label: "KEEP THE QURAN CLOSE", title: "One verse at a time.\nEvery day.", description: "A beautiful, uncluttered space for your daily recitation. Read, reflect, and deepen your understanding with translations, tafsir, and tools that support your journey.", highlights: ["Uthmani, Indopak, and more Arabic scripts", "Translations in multiple languages", "Bookmarks, reading goals, and recitation tracking"] },
  { id: "sunnah", name: "Sunnah", icon: Feather, label: "GUIDANCE FOR EVERYDAY LIFE", title: "Timeless wisdom.\nFor your everyday.", description: "Explore trusted hadith collections and bring the Prophet’s teachings into your routine. Discover guidance, save what resonates, and return to it whenever you need.", highlights: ["Sahih al-Bukhari, Sahih Muslim, and more", "Search by topic, keyword, or narrator", "Personal collections and daily reminders"] },
];
function StoreLinks() {
  return <div className="store-links"><a href={stores.apple} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.1 12.6c0-2 1.6-3 1.7-3.1-1-1.5-2.5-1.7-3-1.7-1.3-.1-2.6.8-3.2.8-.7 0-1.8-.8-2.9-.8-1.5 0-2.9.9-3.6 2.2-1.5 2.7-.4 6.7 1.1 8.9.7 1 1.5 2.1 2.6 2 1.1 0 1.5-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 1.9-1.1 2.6-2.1.8-1.2 1.2-2.3 1.2-2.4-.1 0-2.3-.9-2.3-3.8ZM15 6.4c.6-.8 1.1-1.8 1-2.9-1 .1-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.8 1.1.1 2.2-.6 2.8-1.4Z"/></svg><span><small>Download on the</small>App Store</span><ArrowUpRight size={17}/></a><a href={stores.google} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 3 13 9L4 21V3Zm13 9 3-2v4l-3-2ZM4 3l13 9L4 21" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg><span><small>GET IT ON</small>Google Play</span><ArrowUpRight size={17}/></a></div>;
}
function Index() {
  const [download, setDownload] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <div className="tasneem-page">
    <a className="skip-link" href="#plans">Skip to plans</a>
    <header className="site-header"><div className="shell header-inner"><a className="brand" href="#"><span className="brand-mark"><Moon size={22}/><span className="brand-star">✧</span></span>Tasneem<span className="brand-dot">.</span></a><nav aria-label="Main navigation"><a href="#athan">Athan</a><a href="#quran">Quran</a><a href="#sunnah">Sunnah</a><a className="nav-current" href="#plans">Premium <Sparkles size={13}/></a></nav><button className="header-download" onClick={() => setDownload("Download Tasneem")}>{ready ? "Download app" : "Download app"}<ArrowUpRight size={16}/></button></div></header>
    <main>
      <section id="plans" className="shell pricing-section">
        <div className="intro"><span className="eyebrow pill"><Sparkles size={13}/> TASNEEM PREMIUM</span><h1>A little closer,<br className="mobile-break"/> <em>every day.</em></h1><p>A more meaningful daily routine starts here.<br/>Choose your plan, and make space for your faith.</p></div>
        <div className="pricing-layout"><div className="plans-wrap"><div className="plan-grid">
          <article className="plan-card"><span className="plan-symbol"><Moon size={22}/></span><h2>Monthly</h2><p className="plan-subtitle">A small step. A beautiful beginning.</p><div className="price">$2.99<span>USD / month</span></div><p className="billing-detail">Billed monthly. Cancel anytime.</p><div className="card-rule"/><p className="includes">Your daily companion, with:</p><ul><li><Check/>Complete Premium access</li><li><Check/>Athan, Quran & Sunnah</li><li><Check/>Available on iOS & Android</li></ul><button className="plan-button" onClick={() => setDownload("Monthly plan")}>Get monthly in the app<ArrowRight size={17}/></button></article>
          <article className="plan-card annual"><div className="value-label"><Sparkles size={12}/> THE BETTER VALUE</div><span className="plan-symbol"><Sparkles size={22}/></span><h2>Yearly</h2><p className="plan-subtitle">Build a habit that stays with you.</p><div className="price">$21.99<span>USD / year</span></div><p className="billing-detail">Billed yearly. Cancel anytime.</p><div className="card-rule"/><p className="includes">Everything in Monthly, for a full year:</p><ul><li><Check/>Complete Premium access</li><li><Check/>Athan, Quran & Sunnah</li><li><Check/>Available on iOS & Android</li></ul><button className="plan-button" onClick={() => setDownload("Yearly plan")}>Get yearly in the app<ArrowRight size={17}/></button></article>
        </div><div className="pricing-notes"><span><ShieldCheck size={14}/> Simple plans. No long-term commitment.</span><p>Prices shown in USD. Local prices may vary.</p></div></div>
        <div className="courtyard-panel"><img src={courtyard.url} alt="A peaceful mosque courtyard framed by a sandstone arch" fetchPriority="high"/><div className="image-shade"/><div className="photo-caption"><span>A MOMENT FOR WHAT MATTERS</span><p>More presence.<br/>More purpose.<br/><em>More peace.</em></p><span className="caption-line"/></div><span className="photo-ornament">✧</span></div></div>
        <div className="checkout-note"><span className="status-dot"/>Subscribe directly in the app.<span className="note-secondary">Web checkout is coming soon, in shaa Allah.</span></div>
      </section>
      <section className="feature-overview shell"><div className="section-intro"><span className="eyebrow">FAITH, WOVEN INTO YOUR DAY</span><h2>One app. A more connected you.</h2><p>Thoughtfully made for the moments that bring you closer.</p></div><div className="overview-grid">{features.map(feature => <a key={feature.id} href={`#${feature.id}`} className="overview-card"><span className="feature-icon"><feature.icon size={25} strokeWidth={1.4}/></span><h3>{feature.name}</h3><p>{feature.id === "athan" ? "Let every prayer find its place in your day." : feature.id === "quran" ? "Read, reflect, and return to what matters." : "Timeless guidance for a meaningful life."}</p><span className="text-link">Explore {feature.name}<ArrowUpRight size={15}/></span></a>)}</div></section>
      <div className="feature-details shell">{features.map((feature, i) => <section className="feature-detail" id={feature.id} key={feature.id}><div className="detail-visual"><span className="detail-number">0{i+1}</span><div className="visual-orbit"><div className="orbit-inner"><feature.icon size={58} strokeWidth={1}/></div><span className="orbit-star">✧</span></div><span className="visual-label">{feature.name}<span>YOUR DAILY COMPANION</span></span></div><div className="detail-copy"><span className="eyebrow">{feature.label}</span><h2>{feature.title}</h2><p>{feature.description}</p><ul>{feature.highlights.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul><button className="text-link" onClick={() => setDownload(`Discover ${feature.name}`)}>Discover in the app<ChevronRight size={16}/></button></div></section>)}</div>
      <section className="download-section shell" id="download"><div className="download-ornament"><Moon size={34}/></div><span className="eyebrow">YOUR JOURNEY STARTS HERE</span><h2>Make room for <em>what matters.</em></h2><p>Take Tasneem with you. Available on iOS and Android.</p><StoreLinks/><a className="back-plans" href="#plans">Explore Premium plans <ArrowUpRight size={14}/></a></section>
    </main>
    <footer className="shell"><a href="#" className="brand footer-brand"><Moon size={20}/>Tasneem.</a><p>Thoughtfully made by JalalDevs.</p><a href="mailto:tasneem.support@gmail.com">Get in touch<ArrowUpRight size={14}/></a><span>© {new Date().getFullYear()} Tasneem</span></footer>
    <Dialog open={download !== null} onOpenChange={open => !open && setDownload(null)}><DialogContent className="download-dialog"><span className="dialog-icon"><Download size={25}/></span><span className="eyebrow">TASNEEM PREMIUM</span><DialogTitle>{download}</DialogTitle><DialogDescription>Download Tasneem and subscribe directly in the app. Use your Tasneem account to keep your journey connected.</DialogDescription>{download === "Monthly plan" && <p className="dialog-price">$2.99 USD / month · Cancel anytime</p>}{download === "Yearly plan" && <p className="dialog-price">$21.99 USD / year · Cancel anytime</p>}<StoreLinks/><p className="dialog-note">Web checkout is coming soon, in shaa Allah.</p></DialogContent></Dialog>
    {ready && <span hidden data-testid="app-ready">Ready</span>}
  </div>;
}
