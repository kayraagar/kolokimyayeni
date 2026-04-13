import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useMotionValue, animate, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, Phone, MapPin, X, Menu } from "lucide-react";

const TEAL = "#0E8C8C";
const EASE = [0.22, 1, 0.36, 1];
const LOGO = "/logo.svg";

const Section = ({ children, className = "", id }) => (
  <section id={id} className={`max-w-7xl mx-auto px-6 lg:px-10 ${className}`}>{children}</section>
);

const Reveal = ({ children, delay = 0, y = 24, className = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: EASE }} className={className}>{children}</motion.div>
  );
};

const CTAButton = ({ children, to = "#" }) => (
  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
    <Link to={to} className="inline-flex items-center gap-2 text-white px-7 py-3.5 rounded-full font-medium"
      style={{ background: TEAL }}>{children}</Link>
  </motion.div>
);

const CountUp = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const m = String(value).match(/^([\d.]+)(.*)$/);
  const target = m ? parseFloat(m[1]) : 0;
  const suffix = m ? m[2] : value;
  const mv = useMotionValue(0);
  const [text, setText] = useState("0" + suffix);
  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, target, { duration: 1.5, ease: "easeOut", onUpdate: (v) => setText(Math.round(v) + suffix) });
    return () => c.stop();
  }, [inView]);
  return <span ref={ref}>{text}</span>;
};

const CATEGORIES = ["Tümü", "Alkol Bazlı Temizlik Çözümleri", "Blanket Temizleyiciler", "Kalıp Temizleyiciler", "Etiket Çözümleri"];

const PRODUCTS = [
  { id: 1, name: "W-60 Plus", cat: "Alkol Bazlı Temizlik Çözümleri", img: "/w 60 solvent.jpeg",
    desc: "Yüksek performanslı alkol bazlı temizlik çözümü. Matbaa ekipmanlarında etkin temizlik sağlar.",
    use: "Ofset baskı makinelerinde blanket ve silindir temizliğinde kullanılır.",
    pros: ["Hızlı çözme", "Düşük kalıntı", "Uzun ömürlü kullanım"] },
  { id: 2, name: "Superagum", cat: "Blanket Temizleyiciler", img: "/WhatsApp Image 2023-05-28 at 8.16.48 PM (6).jpeg",
    desc: "Blanket temizleyici ve besleyici. Kauçuk yüzeyi yenileyerek baskı kalitesini artırır.",
    use: "Ofset baskı makinelerinde blanket bakımında kullanılır.",
    pros: ["Kauçuk besleyici", "Temizleyici etki", "Blanket ömrünü uzatır"] },
  { id: 3, name: "EKO Plus-60", cat: "Alkol Bazlı Temizlik Çözümleri", img: "/ekoplus40.png",
    desc: "Ekonomik alkol bazlı temizlik çözümü. Günlük temizlik işlemleri için ideal.",
    use: "Matbaa ve ambalaj üretim tesislerinde genel temizlik.",
    pros: ["Ekonomik", "Yüksek verim", "Geniş kullanım alanı"] },
  { id: 4, name: "Kolostar Plate Cleaner", cat: "Kalıp Temizleyiciler", img: "/hazne suyu.jpeg",
    desc: "Baskı kalıpları için özel temizleyici. Kalıp ömrünü uzatır ve baskı kalitesini korur.",
    use: "Ofset baskı kalıplarının temizliği ve bakımında kullanılır.",
    pros: ["Kalıp koruyucu", "Etkili temizlik", "Kolay uygulama"] },
  { id: 5, name: "ISOPROPIL Alkol", cat: "Alkol Bazlı Temizlik Çözümleri", img: "/isoproil alkol.jpeg",
    desc: "Saf izopropil alkol. Hassas temizlik uygulamaları için yüksek kalite.",
    use: "Elektronik ve hassas parça temizliği, baskı ekipmanı bakımı.",
    pros: ["Saf içerik", "Hızlı buharlaşma", "Kalıntısız"] },
  { id: 6, name: "Etiket Yapıştırıcı Pro", cat: "Etiket Çözümleri", img: "/kolochem üzeri etiket.jpeg",
    desc: "Yüksek yapışkanlık gücüne sahip etiket çözümü. Farklı yüzeylere uygundur.",
    use: "Etiket üretimi ve ambalaj sektöründe etiket yapıştırma işlemlerinde.",
    pros: ["Güçlü yapışma", "Dayanıklı", "Çoklu yüzey uyumu"] },
];

export default function Katalog() {
  const [active, setActive] = useState("Tümü");
  const [selected, setSelected] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const filtered = active === "Tümü" ? PRODUCTS : PRODUCTS.filter(p => p.cat === active);

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-slate-900 font-sans antialiased relative overflow-hidden">
      {/* Ambient */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(ellipse at center, rgba(14,140,140,0.08) 0%, rgba(247,247,247,0) 60%)" }} />
        <div className="absolute top-[1100px] -left-40 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(14,140,140,0.06) 0%, rgba(247,247,247,0) 70%)" }} />
        <div className="absolute top-[1900px] -right-40 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(14,140,140,0.05) 0%, rgba(247,247,247,0) 70%)" }} />
      </div>

      <div className="relative z-10">
        {/* HEADER */}
        <header className="sticky top-0 z-50 backdrop-blur bg-[#f7f7f7]/80 border-b border-slate-200/60">
          <Section className="flex items-center justify-between py-5">
            <Link to="/" className="block"><img src={LOGO} alt="KOLO CHEM" className="h-9 w-auto" /></Link>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
              <Link to="/hakkimizda" className="relative group">Hakkımızda
                <span className="absolute left-0 -bottom-1 h-px w-0 group-hover:w-full transition-all duration-300" style={{ background: TEAL }} />
              </Link>
              <Link to="/katalog" className="relative group">Katalog
                <span className="absolute left-0 -bottom-1 h-px w-0 group-hover:w-full transition-all duration-300" style={{ background: TEAL }} />
              </Link>
              <CTAButton to="/iletisim">İletişim <ArrowRight className="w-4 h-4" /></CTAButton>
            </nav>
            <button className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </Section>
          <AnimatePresence>
            {mobileOpen && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="md:hidden overflow-hidden border-t border-slate-200/60 bg-[#f7f7f7]/95">
                <Section className="py-4 flex flex-col gap-1">
                  {[["Hakkımızda", "/hakkimizda"], ["Katalog", "/katalog"]].map(([l, h]) => (
                    <Link key={l} to={h} onClick={() => { setMobileOpen(false); window.scrollTo(0, 0); }}
                      className="py-3 px-2 text-sm font-medium text-slate-700 hover:text-slate-900 border-b border-slate-100 last:border-0">
                      {l}
                    </Link>
                  ))}
                  <div className="pt-3">
                    <CTAButton to="/iletisim">İletişim <ArrowRight className="w-4 h-4" /></CTAButton>
                  </div>
                </Section>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* HERO */}
        <Section className="pt-24 pb-16 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}
            className="inline-block px-5 py-2 rounded-full border border-slate-200 bg-white text-xs font-medium tracking-wider uppercase text-slate-600 mb-6">
            Kataloğumuz
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">Ürünlerimiz</motion.h1>
          <motion.p initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Matbaa, ambalaj ve etiket sektörüne yönelik yüksek performanslı kimyasal çözümler sunuyoruz.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
            className="mt-3 text-sm text-slate-500 max-w-xl mx-auto">
            Üretim süreçlerinizi daha verimli ve güvenli hale getiren ürünlerimizi inceleyin.
          </motion.p>
        </Section>

        {/* FILTER BAR */}
        <Section className="pb-10">
          <Reveal>
            <div className="flex flex-wrap justify-center gap-3">
              {CATEGORIES.map((cat) => {
                const act = active === cat;
                return (
                  <motion.button key={cat} onClick={() => setActive(cat)}
                    whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${act ? "text-white shadow-lg" : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300"}`}
                    style={act ? { background: TEAL } : {}}>
                    {cat}
                  </motion.button>
                );
              })}
            </div>
          </Reveal>
        </Section>

        {/* PRODUCT GRID */}
        <Section className="pb-24">
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div key={p.id} layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: EASE }}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelected(p)}
                  className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_50px_rgba(15,23,42,0.12)] transition-shadow duration-300 overflow-hidden cursor-pointer group">
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <motion.img src={p.img} alt={p.name} loading="lazy"
                      whileHover={{ scale: 1.05 }} transition={{ duration: 0.5, ease: EASE }}
                      className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-wider font-medium" style={{ color: TEAL }}>{p.cat}</div>
                      <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-teal-50 flex items-center justify-center transition-colors duration-300">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: TEAL }} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </Section>

        {/* TRUST STRIP */}
        <Section className="pb-24">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-100 p-px rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(15,23,42,0.06)]">
              {[["100+", "Müşteri"], ["30+", "Ürün"], ["20+", "Yıl Tecrübe"], ["7/24", "Teknik Destek"]].map(([v, l], i) => (
                <Reveal key={i} delay={i * 0.08} className="bg-white">
                  <div className="p-8 text-center">
                    <div className="text-4xl font-bold" style={{ color: TEAL }}><CountUp value={v} /></div>
                    <div className="mt-2 text-sm text-slate-600">{l}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </Section>

        {/* CTA */}
        <Section className="pb-24">
          <Reveal>
            <div className="rounded-3xl p-6 sm:p-12 lg:p-16 text-center" style={{ background: `linear-gradient(135deg, ${TEAL} 0%, #064e4e 100%)` }}>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">İhtiyacınıza uygun çözümü birlikte belirleyelim</h2>
              <p className="mt-4 text-teal-50 max-w-2xl mx-auto">Üretim sürecinize en uygun kimyasal çözüm için bizimle iletişime geçin.</p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block mt-8">
                <Link to="/iletisim" className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-full font-semibold">
                  İletişim <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </Reveal>
        </Section>

        {/* FOOTER */}
        <footer className="bg-[#f7f7f7] border-t border-slate-200">
          <Section className="py-20 grid md:grid-cols-3 gap-12">
            <Reveal>
              <Link to="/"><img src={LOGO} alt="KOLO CHEM" className="h-12 w-auto" /></Link>
              <p className="mt-6 text-slate-700">Endüstriyel kimyanın tek adresi.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h4 className="font-semibold text-slate-900 mb-5">Sayfalar</h4>
              <ul className="space-y-3 text-slate-600">
                {[["Ana Sayfa", "/"], ["Hakkımızda", "/hakkimizda"], ["Katalog", "/katalog"], ["İletişim", "/iletisim"]].map(([p, h]) => (
                  <li key={p}><Link to={h} className="hover:text-slate-900 transition-colors">{p}</Link></li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <h4 className="font-semibold text-slate-900 mb-5">Adreslerimiz</h4>
              <ul className="space-y-5">
                {[
                  { Icon: Mail, t: "muhasebe@kolokimya.com" },
                  { Icon: Phone, t: "+90 532 573 73 36" },
                  { Icon: MapPin, t: "İKİTELLİ OSB MAH. AYKOSAN SİT. 4 LÜ D BLOK NO:12 BAŞAKŞEHİR / İSTANBUL" },
                  { Icon: MapPin, t: "TOPKAPI 2.MATBAACILAR SİTESİ D-BLOK 5.KAT NO:8 ZEYTİNBURNU / İSTANBUL" },
                ].map((row, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white" style={{ background: TEAL }}>
                      <row.Icon className="w-4 h-4" />
                    </span>
                    <span className="text-slate-700 leading-relaxed pt-1.5">{row.t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </Section>
          <div className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">© 2026 KOLO CHEM</div>
        </footer>
      </div>

      {/* PRODUCT MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6">
            <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl sm:rounded-3xl max-w-2xl w-full overflow-y-auto max-h-[90vh] shadow-2xl">
              <div className="grid md:grid-cols-2">
                <div className="aspect-video md:aspect-square bg-slate-100">
                  <img src={selected.img} alt={selected.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 md:p-8 relative">
                  <button onClick={() => setSelected(null)} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition">
                    <X className="w-4 h-4" />
                  </button>
                  <div className="text-xs uppercase tracking-wider font-medium" style={{ color: TEAL }}>{selected.cat}</div>
                  <h3 className="mt-2 text-2xl font-bold">{selected.name}</h3>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">{selected.desc}</p>
                  <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">Kullanım Alanı</h4>
                  <p className="mt-1 text-sm text-slate-600">{selected.use}</p>
                  <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">Avantajlar</h4>
                  <ul className="mt-2 space-y-1">
                    {selected.pros.map((pr, i) => (
                      <li key={i} className="text-sm text-slate-600 flex gap-2"><span style={{ color: TEAL }}>✓</span>{pr}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
