import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useMotionValue, useTransform, animate, useScroll, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Beaker, Truck, Headphones, Mail, Phone, MapPin, Menu, X } from "lucide-react";

const TEAL = "#0E8C8C";
const EASE = [0.22, 1, 0.36, 1];

const Section = ({ children, className = "", id }) => (
  <section id={id} className={`max-w-7xl mx-auto px-6 lg:px-10 ${className}`}>{children}</section>
);

const Reveal = ({ children, delay = 0, y = 24, className = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: EASE }} className={className}>{children}</motion.div>
  );
};

const Card = ({ children, className = "", hover = true }) => (
  <motion.div whileHover={hover ? { y: -6 } : {}} transition={{ duration: 0.3, ease: EASE }}
    className={`bg-white rounded-2xl shadow-[0_4px_24px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_50px_rgba(15,23,42,0.12)] transition-shadow duration-300 ${className}`}>{children}</motion.div>
);

const MotionLink = motion(Link);

const CTAButton = ({ children, href, to, className = "", onClick }) => {
  const cls = `inline-flex items-center gap-2 text-white px-7 py-3.5 rounded-full font-medium ${className}`;
  if (to) return (
    <MotionLink to={to} onClick={onClick}
      whileHover={{ scale: 1.05, backgroundColor: "#0a7070" }} whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2, ease: EASE }} className={cls} style={{ background: TEAL }}>
      {children}
    </MotionLink>
  );
  return (
    <motion.a href={href} onClick={onClick} whileHover={{ scale: 1.05, backgroundColor: "#0a7070" }} whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2, ease: EASE }} className={cls} style={{ background: TEAL }}>{children}</motion.a>
  );
};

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

export default function KoloChem() {
  const stats = [
    { v: "100+", l: "Müşteri Sayısı" }, { v: "99%+", l: "Müşteri Memnuniyeti" },
    { v: "30+", l: "Ürün Çeşidi" }, { v: "24/7", l: "Teknik Destek" }, { v: "25+", l: "Sektörel Tecrübe" },
  ];
  const values = [
    { icon: Beaker, t: "Sektöre Özel Formülasyonlar", d: "Matbaa, ambalaj ve etiket sektörlerine özel geliştirilmiş kimyasal çözümler." },
    { icon: Truck, t: "Hızlı ve Güvenilir Tedarik", d: "Stok yönetimi ve lojistik ağımızla zamanında teslimat garantisi." },
    { icon: Headphones, t: "Teknik Destek & Danışmanlık", d: "Uzman ekibimizle uygulama öncesi ve sonrası kesintisiz destek." },
  ];
  const products = [
    { c: "Alkol Bazlı Temizlik Çözümleri", t: "W-60 Plus", img: "/w 60 solvent.jpeg" },
    { c: "Blanket Temizleyiciler", t: "Superagum", img: "/WhatsApp Image 2023-05-28 at 8.16.48 PM (6).jpeg" },
    { c: "Alkol Bazlı Temizlik Çözümleri", t: "EKO Plus-60", img: "/ekoplus40.png" },
    { c: "Kalıp Temizleyiciler", t: "Kolostar Plate Cleaner", img: "/hazne suyu.jpeg" },
    { c: "Alkol Bazlı Temizlik Çözümleri", t: "ISOPROPIL Alkol", img: "/isoproil alkol.jpeg" },
    { c: "Etiket Çözümleri", t: "Etiket Yapıştırıcı Pro", img: "/kolochem üzeri etiket.jpeg" },
  ];
  const steps = [
    { n: "01", t: "İhtiyaç Analizi", d: "Müşterinin üretim süreci ve gereksinimleri detaylı şekilde analiz edilir." },
    { n: "02", t: "Test ve Doğrulama", d: "Gerekli testler ve denemeler yapılarak en uygun çözüm sahada doğrulanır." },
    { n: "03", t: "Teslimat ve Süreç Takibi", d: "Ürün teslimatı sonrası süreç takibi ve teknik destek sağlanır." },
  ];

  const [mobileOpen, setMobileOpen] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroImgY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const heroLines = ["Endüstriyel kimyanın", "tek adresi."];

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-slate-900 font-sans antialiased relative overflow-hidden">
      {/* Ambient soft shadows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(ellipse at center, rgba(14,140,140,0.08) 0%, rgba(247,247,247,0) 60%)" }} />
        <div className="absolute top-[1200px] -left-40 w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(14,140,140,0.07) 0%, rgba(247,247,247,0) 70%)" }} />
        <div className="absolute top-[2200px] -right-40 w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(14,140,140,0.06) 0%, rgba(247,247,247,0) 70%)" }} />
        <div className="absolute top-[3200px] left-1/3 w-[800px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(14,140,140,0.05) 0%, rgba(247,247,247,0) 65%)" }} />
      </div>
      <div className="relative z-10">
      <header className="sticky top-0 z-50 backdrop-blur bg-[#f7f7f7]/80 border-b border-slate-200/60">
        <Section className="flex items-center justify-between py-5">
          <Link to="/" className="block"><img src="/logo.svg" alt="KOLO CHEM" className="h-9 w-auto" /></Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
            {[["Hakkımızda", "/hakkimizda"], ["Katalog", "/katalog"]].map(([l, h]) => (
              <Link key={l} to={h} className="relative group">{l}
                <span className="absolute left-0 -bottom-1 h-px w-0 group-hover:w-full transition-all duration-300" style={{ background: TEAL }} />
              </Link>
            ))}
            <CTAButton to="/iletisim" className="!px-5 !py-2.5 text-sm">İletişim <ArrowRight className="w-4 h-4" /></CTAButton>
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
                  <CTAButton href="#contact" className="!px-5 !py-2.5 text-sm w-full justify-center" onClick={() => setMobileOpen(false)}>
                    İletişim <ArrowRight className="w-4 h-4" />
                  </CTAButton>
                </div>
              </Section>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <Section className="grid lg:grid-cols-2 gap-12 items-center pt-20 pb-24">
        <div ref={heroRef}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            {heroLines.map((line, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: EASE }}
                className="block" style={i === 1 ? { color: TEAL } : {}}>{line}</motion.span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
            Matbaa, ambalaj ve etiket sektörlerine yönelik yüksek performanslı kimyasal çözümler geliştiriyor; kalite ve sürdürülebilirliği bir araya getiriyoruz.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }} className="mt-8">
            <CTAButton href="#about">Hakkımızda <ArrowRight className="w-4 h-4" /></CTAButton>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE }} style={{ y: heroImgY }}>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <Card hover={false} className="aspect-[4/5] overflow-hidden">
              <img src="/T6vNYTOaxwOoJ3oOUdytEsujUuc.png" alt="Hero" className="w-full h-full object-cover" />
            </Card>
          </motion.div>
        </motion.div>
      </Section>

      <Section className="pb-24">
        <Reveal>
          <Card hover={false} className="grid grid-cols-2 md:grid-cols-5 gap-px bg-slate-100 p-px overflow-hidden">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.08} className="bg-white">
                <div className="p-8 text-center">
                  <div className="text-4xl font-bold" style={{ color: TEAL }}><CountUp value={s.v} /></div>
                  <div className="mt-2 text-sm text-slate-600">{s.l}</div>
                </div>
              </Reveal>
            ))}
          </Card>
        </Reveal>
      </Section>

      <Section className="pb-24 grid md:grid-cols-3 gap-6">
        {values.map((v, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}>
            <Card className="p-8 group h-full">
              <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3, ease: EASE }}
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${TEAL}15` }}>
                <v.icon className="w-6 h-6" style={{ color: TEAL }} />
              </motion.div>
              <h3 className="text-xl font-semibold">{v.t}</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{v.d}</p>
            </Card>
          </motion.div>
        ))}
      </Section>

      <Section id="products" className="pb-24">
        <Reveal className="max-w-2xl mb-12">
          <h2 className="text-4xl font-bold tracking-tight">Ürünlerimiz</h2>
          <p className="mt-4 text-slate-600 text-lg">Matbaa, ambalaj ve etiket sektörüne yönelik yüksek performanslı kimyasal çözümler. Matbaa, ambalaj ve etiket sektörüne yönelik çözümler sunuyoruz.</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: EASE }}>
              <Link to="/urunler" onClick={() => window.scrollTo(0, 0)} className="block">
              <Card className="overflow-hidden group cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img whileHover={{ scale: 1.05 }} transition={{ duration: 0.5, ease: EASE }}
                    src={p.img} alt={p.t} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-wider font-medium" style={{ color: TEAL }}>{p.c}</div>
                    <h3 className="mt-2 text-lg font-semibold">{p.t}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-teal-50 flex items-center justify-center transition-colors duration-300">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: TEAL }} />
                  </div>
                </div>
              </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="about" className="pb-24 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <h2 className="text-4xl font-bold tracking-tight leading-tight">Kimyasal Çözümlerde Güven, Kalite ve Uzmanlık</h2>
          <ul className="mt-8 space-y-4">
            {["Sürdürülebilir üretim", "Sektöre özel üretim (matbaa, ambalaj, etiket)", "Sertifikalı içerikler"].map((b, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
                className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: TEAL }}>
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-slate-700">{b}</span>
              </motion.li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <Card hover={false} className="aspect-square overflow-hidden">
            <img src="/foto1.png" alt="Kimyasal Çözümler" className="w-full h-full object-cover" />
          </Card>
        </Reveal>
      </Section>

      <Section className="pb-24">
        <Reveal><h2 className="text-4xl font-bold tracking-tight mb-12">Çalışma Sürecimiz</h2></Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay: i * 0.18, ease: EASE }}>
              <Card className="p-8 group">
                <motion.div className="text-5xl font-bold" style={{ color: TEAL }}
                  whileHover={{ scale: 1.1 }} transition={{ duration: 0.3, ease: EASE }}>{s.n}</motion.div>
                <h3 className="mt-4 text-xl font-semibold">{s.t}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{s.d}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <footer id="contact" className="bg-[#f7f7f7] text-slate-700 mt-12 border-t border-slate-200">
        <Section className="py-20 grid md:grid-cols-3 gap-12">
          <Reveal>
            <Link to="/"><img src="/logo.svg" alt="KOLO CHEM" className="h-12 w-auto" /></Link>
            <p className="mt-6 text-slate-700">Endüstriyel kimyanın tek adresi.</p>
          </Reveal>

          <Reveal delay={0.1}>
            <h4 className="font-semibold text-slate-900 mb-5">Sayfalar</h4>
            <ul className="space-y-3 text-slate-600">
              {[["Ana Sayfa", "/"], ["Hakkımızda", "/hakkimizda"], ["Ürünlerimiz", "/urunler"], ["Katalog", "/katalog"], ["İletişim", "/iletisim"]].map(([p, h], i) => (
                <motion.li key={p} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }}>
                  <Link to={h} onClick={() => window.scrollTo(0, 0)} className="relative inline-block group hover:text-slate-900 transition-colors">{p}
                    <span className="absolute left-0 -bottom-0.5 h-px w-0 group-hover:w-full transition-all duration-300" style={{ background: TEAL }} />
                  </Link>
                </motion.li>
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
                <motion.li key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                  className="flex items-start gap-3">
                  <motion.span whileHover={{ scale: 1.1 }} transition={{ duration: 0.3, ease: EASE }}
                    className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white"
                    style={{ background: TEAL }}>
                    <row.Icon className="w-4 h-4" />
                  </motion.span>
                  <span className="text-slate-700 leading-relaxed pt-1.5">{row.t}</span>
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </Section>
        <div className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">© 2026 KOLO CHEM</div>
      </footer>
      </div>
    </div>
  );
}
