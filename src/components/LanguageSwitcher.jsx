import { useLanguage } from "../LanguageContext";

const TEAL = "#0E8C8C";

const LANGS = [
  { code: "tr", flag: "🇹🇷", label: "TR" },
  { code: "en", flag: "🇬🇧", label: "EN" },
  { code: "fr", flag: "🇫🇷", label: "FR" },
];

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1">
      {LANGS.map((l, i) => (
        <span key={l.code} className="flex items-center">
          {i > 0 && (
            <span className="text-slate-300 mx-0.5 select-none">|</span>
          )}
          <button
            onClick={() => setLang(l.code)}
            className="flex items-center gap-1 px-1.5 py-1 rounded text-xs font-medium transition-colors duration-200 hover:text-slate-900"
            style={
              lang === l.code
                ? {
                    color: TEAL,
                    borderBottom: `2px solid ${TEAL}`,
                    borderRadius: 0,
                  }
                : { color: "#64748b", borderBottom: "2px solid transparent" }
            }
          >
            <span>{l.flag}</span>
            <span>{l.label}</span>
          </button>
        </span>
      ))}
    </div>
  );
}
