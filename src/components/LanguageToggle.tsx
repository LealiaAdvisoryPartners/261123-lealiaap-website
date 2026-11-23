import { ChevronDown } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/contexts/LanguageContext";
import { HREFLANG } from "@/components/SEOHead";
import { buildPath, LANGUAGE_LABELS, stripLanguage, type Language } from "@/lib/routing";

// Ordem no menu (diferente de LANGUAGES).
const MENU_ORDER: Language[] = ["en", "es", "pt"];

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const otherLangs = MENU_ORDER.filter((l) => l !== language);

  const changeLanguage = (nextLang: Language) => {
    // Update context (sets localStorage + nf_country cookie)
    setLanguage(nextLang);

    // Get current path without language prefix
    const currentPath = stripLanguage(location.pathname);
    
    // Build new path with new language
    const newPath = buildPath(nextLang, currentPath);
    
    // Navigate using React Router (no page reload)
    navigate(newPath, { replace: true });
  };

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button
          className={`flex items-center gap-1 font-body font-medium transition-colors hover:text-accent text-foreground`}
        >
          {LANGUAGE_LABELS[language]}
          <ChevronDown className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-fit w-auto">
        {otherLangs.map((lang) => (
          <DropdownMenuItem key={lang} asChild className="hover:bg-transparent hover:text-accent focus:bg-transparent focus:text-accent cursor-pointer">
            {/* Link real para a página equivalente; o clique mantém a navegação sem recarregar. */}
            <a
              href={buildPath(lang, stripLanguage(location.pathname))}
              hrefLang={HREFLANG[lang]}
              onClick={(e) => {
                e.preventDefault();
                changeLanguage(lang);
              }}
            >
              {LANGUAGE_LABELS[lang]}
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageToggle;
