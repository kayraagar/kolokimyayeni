import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin, Shield, Clock, Menu, X } from "lucide-react";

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

const Field = ({ label, type = "text", as = "input", value, onChange, name }) => {
  const [focus, setFocus] = useState(false);
  const Comp = as;
  return (
    <div className="relative">
      <label className="block text-sm font-medium text-slate-700 mb-2">{label}</label>
      <Comp
        type={type} name={name} value={value} onChange={onChange}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        rows={as === "textarea" ? 4 : undefined}
        className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 outline-none transition-all duration-300 resize-none"
        style={focus ? { borderColor: TEAL, boxShadow: `0 0 0 4px ${TEAL}20` } : {}}
      />
    </div>
  );
};

const WEB3FORMS_KEY = "28c03921-9601-4af4-a06d-2fc3d0b5bf2e";

export default function Iletisim() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [form, setForm] = useState({ ad: "", email: "", tel: "", firma: "", mesaj: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Kolo Chem - Yeni İletişim Formu",
          from_name: form.ad,
          email: form.email,
          phone: form.tel,
          company: form.firma,
          message: form.mesaj,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
        setForm({ ad: "", email: "", tel: "", firma: "", mesaj: "" });
        setTimeout(() => setSent(false), 4000);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-slate-900 font-sans antialiased relative overflow-hidden">
      {/* Ambient */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(ellipse at center, rgba(14,140,140,0.08) 0%, rgba(247,247,247,0) 60%)" }} />
        <div className="absolute top-[900px] -left-40 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(14,140,140,0.06) 0%, rgba(247,247,247,0) 70%)" }} />
        <div className="absolute top-[1700px] -right-40 w-[600px] h-[600px] rounded-full"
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
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/iletisim" className="inline-flex items-center gap-2 text-white px-5 py-2.5 rounded-full font-medium text-sm" style={{ background: TEAL }}>
                  İletişim <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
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
                  {[["Hakkımızda", "/hakkimizda"], ["Katalog", "/katalog"], ["İletişim", "/iletisim"]].map(([l, h]) => (
                    <Link key={l} to={h} onClick={() => { setMobileOpen(false); window.scrollTo(0, 0); }}
                      className="py-3 px-2 text-sm font-medium text-slate-700 hover:text-slate-900 border-b border-slate-100 last:border-0">
                      {l}
                    </Link>
                  ))}
                </Section>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* HERO */}
        <Section className="pt-24 pb-16 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-block px-5 py-2 rounded-full border border-slate-200 bg-white text-xs font-medium tracking-wider uppercase text-slate-600 mb-6">
            İletişim
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight leading-[1.08] max-w-4xl mx-auto">
            Hemen ekibimizle <span style={{ color: TEAL }}>iletişime geçin!</span>
          </motion.h1>
        </Section>

        {/* FORM + INFO */}
        <Section className="pb-24 grid lg:grid-cols-2 gap-12">
          <Reveal>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">Ekiple İletişime Geçin</h2>
            <p className="mt-5 text-slate-600 text-lg leading-relaxed max-w-md">
              Matbaa, ambalaj ve etiket sektörlerine yönelik ihtiyaçlarınıza en uygun kimyasal çözümleri birlikte belirleyelim. Formu doldurun, ekibimiz en kısa sürede sizinle iletişime geçsin.
            </p>

            <ul className="mt-10 space-y-5">
              {[
                { Icon: Mail, t: "muhasebe@kolokimya.com" },
                { Icon: Phone, t: "+90 532 573 73 36" },
                { Icon: MapPin, t: "İKİTELLİ OSB MAH. AYKOSAN SİT. 4 LÜ D BLOK NO:12 BAŞAKŞEHİR / İSTANBUL" },
                { Icon: MapPin, t: "TOPKAPI 2.MATBAACILAR SİTESİ D-BLOK 5.KAT NO:8 ZEYTİNBURNU / İSTANBUL" },
              ].map((row, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                  className="flex items-start gap-3">
                  <motion.span whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}
                    className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white"
                    style={{ background: TEAL }}>
                    <row.Icon className="w-4 h-4" />
                  </motion.span>
                  <span className="text-slate-700 leading-relaxed pt-2">{row.t}</span>
                </motion.li>
              ))}
            </ul>
          </Reveal>

          <motion.div initial={{ opacity: 0, scale: 0.96, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, ease: EASE }}
            className="bg-white rounded-3xl p-8 lg:p-10 shadow-[0_8px_40px_rgba(15,23,42,0.08)] border border-slate-100">
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Ad Soyad" name="ad" value={form.ad} onChange={onChange} />
                <Field label="Email Adresi" type="email" name="email" value={form.email} onChange={onChange} />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Telefon Numarası" type="tel" name="tel" value={form.tel} onChange={onChange} />
                <Field label="Firma Adı" name="firma" value={form.firma} onChange={onChange} />
              </div>
              <Field label="Mesaj" as="textarea" name="mesaj" value={form.mesaj} onChange={onChange} />

              <motion.button type="submit" disabled={loading} whileHover={{ scale: loading ? 1 : 1.02, backgroundColor: "#0a7070" }}
                whileTap={{ scale: loading ? 1 : 0.98 }} transition={{ duration: 0.2 }}
                className="w-full py-4 rounded-full text-white font-semibold text-base flex items-center justify-center gap-2 disabled:opacity-70"
                style={{ background: TEAL }}>
                {sent ? "Gönderildi ✓" : loading ? "Gönderiliyor..." : <>Gönder <ArrowRight className="w-4 h-4" /></>}
              </motion.button>
              {error && (
                <p className="text-center text-sm text-red-500">Bir hata oluştu, lütfen tekrar deneyin.</p>
              )}

              <div className="pt-2 space-y-2 text-center">
                <p className="text-sm text-slate-600 flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4" style={{ color: TEAL }} />
                  24 saat içinde geri dönüş yapılır
                </p>
                <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5">
                  <Shield className="w-3 h-3" />
                  Tüm bilgileriniz gizli tutulur.
                </p>
              </div>
            </form>
          </motion.div>
        </Section>

        {/* MAP */}
        <Section className="pb-24">
          <Reveal>
            <div className="rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(15,23,42,0.08)] border border-slate-100">
              <iframe
                title="Kolo Chem Lokasyonları"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.7!2d28.8!3d41.06!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sI%CC%87kitelli+OSB!5e0!3m2!1str!2str!4v1700000000000"
                width="100%" height="400" style={{ border: 0 }} loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
        </Section>

        {/* CTA STRIP */}
        <Section className="pb-24">
          <Reveal>
            <div className="rounded-3xl p-6 sm:p-12 lg:p-16 text-center" style={{ background: `linear-gradient(135deg, ${TEAL} 0%, #064e4e 100%)` }}>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight max-w-2xl mx-auto">
                İhtiyacınıza özel çözüm için bizimle iletişime geçin
              </h2>
              <motion.a href="#top" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-full font-semibold mt-8">
                Teklif Al <ArrowRight className="w-4 h-4" />
              </motion.a>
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
    </div>
  );
}
