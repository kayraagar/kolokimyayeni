import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useMotionValue, animate, AnimatePresence } from "framer-motion";
import { ArrowRight, Target, Eye, Sparkles, Mail, Phone, MapPin, ArrowDownRight, Menu, X } from "lucide-react";

const TEAL = "#0E8C8C";
const EASE = [0.22, 1, 0.36, 1];
const LOGO = "/logo.svg"; // public/logo.svg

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

export default function Hakkimizda() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const stats = [
    { v: "25+", l: "Yıllık Sektörel Tecrübe" },
    { v: "100+", l: "Kurumsal Müşteri Sayısı" },
    { v: "30+", l: "Ürün Çeşidi" },
    { v: "99%+", l: "Müşteri Memnuniyeti" },
  ];

  const cards = [
    {
      icon: Target, t: "Misyonumuz",
      d: "Kolo Kimya olarak, matbaa, ambalaj ve etiket sektörlerine yönelik yenilikçi ve yüksek performanslı kimyasal çözümler sunarak müşterilerimizin üretim süreçlerini iyileştirmeyi hedefliyoruz."
    },
    {
      icon: Eye, t: "Vizyonumuz",
      d: "Kimya sektöründe güvenilir ve tercih edilen bir marka olarak, geliştirdiğimiz çözümlerle sektörde fark yaratan ve yön veren firmalardan biri olmak."
    },
    {
      icon: Sparkles, t: "Neden Kolo Kimya",
      d: "Deneyim, teknik bilgi ve çözüm odaklı yaklaşımımız ile müşterilerimize yalnızca ürün değil; sürdürülebilir kalite ve uzun vadeli iş ortaklığı sunuyoruz."
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-slate-900 font-sans antialiased relative overflow-hidden">
      {/* Ambient soft shadows — referans görseldeki yumuşak ışık hissi */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(ellipse at center, rgba(14,140,140,0.08) 0%, rgba(247,247,247,0) 60%)" }} />
        <div className="absolute top-[900px] -left-40 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(14,140,140,0.06) 0%, rgba(247,247,247,0) 70%)" }} />
        <div className="absolute top-[1600px] -right-40 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(14,140,140,0.05) 0%, rgba(247,247,247,0) 70%)" }} />
      </div>
      <div className="relative z-10">
      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur bg-[#f7f7f7]/80 border-b border-slate-200/60">
        <Section className="flex items-center justify-between py-5">
          <Link to="/" className="block"><img src={LOGO} alt="KOLO CHEM" className="h-9 w-auto" /></Link>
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

      {/* HERO – CENTERED */}
      <Section className="pt-24 pb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-block px-5 py-2 rounded-full border border-slate-200 bg-white text-xs font-medium tracking-wider uppercase text-slate-600 mb-6">
          Hakkımızda
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight leading-[1.08] max-w-4xl mx-auto">
          Endüstriyel çözümlerde <span style={{ color: TEAL }}>güvenin ve kalitenin</span> adresi
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Kolo Kimya, matbaa, ambalaj ve etiket sektörlerine yönelik kimyasal çözümler üretir. Uzmanlık, kalite ve sürdürülebilir üretim anlayışıyla işletmenize değer katar.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE }} className="mt-8">
          <CTAButton to="/iletisim">İletişim <ArrowRight className="w-4 h-4" /></CTAButton>
        </motion.div>
      </Section>

      {/* STATS */}
      <Section className="pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-t border-slate-200 pt-12">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <ArrowDownRight className="w-5 h-5 text-slate-400 mb-4" />
              <div className="text-4xl md:text-5xl font-bold text-slate-900"><CountUp value={s.v} /></div>
              <div className="mt-3 text-sm text-slate-600">{s.l}</div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* IMAGE + TEXT */}
      <Section className="pb-24 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <Card hover={false} className="aspect-[5/4] overflow-hidden group">
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.6, ease: EASE }}
              className="w-full h-full"
              style={{ backgroundImage: 'url(/6xSubjPOMxsmYdmlfiWX51dQaE.png)', backgroundSize: 'cover', backgroundPosition: 'center bottom' }} />
          </Card>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="inline-block px-5 py-2 rounded-full border border-slate-200 bg-white text-xs font-medium tracking-wider uppercase text-slate-600 mb-5">
            Tecrübemiz
          </div>
          <h2 className="text-4xl font-bold tracking-tight leading-tight">
            20+ yıllık tecrübeyle <span style={{ color: TEAL }}>güvenilir kimyasal çözümler</span>
          </h2>
          <p className="mt-6 text-slate-600 text-lg leading-relaxed">
            Kolo Kimya olarak, matbaa, ambalaj ve etiket sektörlerinde üretim süreçlerini daha verimli, güvenli ve sürdürülebilir hale getiren kimyasal çözümler geliştiriyoruz. Deneyimimiz ve teknik uzmanlığımız ile işletmelere sadece ürün değil, çözüm sunuyoruz.
          </p>
        </Reveal>
      </Section>

      {/* 3 INFO CARDS */}
      <Section className="pb-24 grid md:grid-cols-3 gap-12">
        {cards.map((c, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3, ease: EASE }}
              className="inline-block px-5 py-2 rounded-full text-white text-sm font-medium mb-6"
              style={{ background: TEAL }}>
              {c.t}{c.t === "Neden Kolo Kimya" ? "?" : ""}
            </motion.div>
            <p className="text-slate-600 leading-relaxed text-lg">{c.d}</p>
          </motion.div>
        ))}
      </Section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#f7f7f7] text-slate-700 mt-12 border-t border-slate-200">
        <Section className="py-20 grid md:grid-cols-3 gap-12">
          <Reveal>
            <Link to="/"><img src={LOGO} alt="KOLO CHEM" className="h-12 w-auto" /></Link>
            <p className="mt-6 text-slate-700">Endüstriyel kimyanın tek adresi.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h4 className="font-semibold text-slate-900 mb-5">Sayfalar</h4>
            <ul className="space-y-3 text-slate-600">
              {[["Ana Sayfa", "/"], ["Hakkımızda", "/hakkimizda"], ["Katalog", "/katalog"], ["İletişim", "/iletisim"]].map(([p, h], i) => (
                <motion.li key={p} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }}>
                  <Link to={h} className="relative inline-block group hover:text-slate-900 transition-colors">{p}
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
