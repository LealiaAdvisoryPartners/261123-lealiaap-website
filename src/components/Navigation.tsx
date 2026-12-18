import { useCallback, useEffect, useRef, useState, type FocusEvent as ReactFocusEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import { buildPath, stripLanguage } from "@/lib/routing";
import { NAV_COPY, NAV_SERVICE_SLUGS } from "@/translations/nav";
import { Magnetic } from "@/components/motion/MagneticButton";
import logoHeader from "@/assets/lealia-logo.png";

/** Páginas em que "Serviços" aparece ativo: a geral e as 5 de serviço. */
const SERVICES_SECTION = new Set<string>(["services", ...NAV_SERVICE_SLUGS]);

/** Atraso ao fechar o submenu ao sair com o rato (permite chegar ao painel). */
const HOVER_CLOSE_DELAY = 160;

const PLAIN_LINK = "text-sm tracking-wide font-body link-underline transition-colors hover:text-accent";
const PILL_LINK =
  "text-sm tracking-wide font-body transition-colors hover:text-accent border border-accent rounded-full px-3 py-1 bg-transparent whitespace-nowrap";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();
  const { t, language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const copy = NAV_COPY[language];

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const actual = stripLanguage(location.pathname).replace(/^\/|\/$/g, "");
  const isActive = (slug: string) => actual === slug;
  const servicesActive = SERVICES_SECTION.has(actual);
  const path = (slug: string) => buildPath(language, `/${slug}`);

  const serviceItems = [
    ...NAV_SERVICE_SLUGS.map((slug) => ({ slug, ...copy.services[slug] })),
    { slug: "services", title: copy.viewAll, description: copy.viewAllDescription },
  ];

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  // Fecha menus ao mudar de página.
  useEffect(() => {
    clearCloseTimer();
    setServicesOpen(false);
    setIsOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname, clearCloseTimer]);

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  // Menu móvel: Esc fecha-o (acessibilidade de teclado).
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const openOnHover = () => {
    clearCloseTimer();
    setServicesOpen(true);
  };
  const closeOnLeave = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setServicesOpen(false), HOVER_CLOSE_DELAY);
  };

  const panelLinks = () => Array.from(panelRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);

  /** Abre e foca o primeiro (ou último) item; o painel só existe depois do render. */
  const openAndFocus = (which: "first" | "last") => {
    clearCloseTimer();
    setServicesOpen(true);
    requestAnimationFrame(() => {
      const links = panelLinks();
      (which === "first" ? links[0] : links[links.length - 1])?.focus();
    });
  };

  const onTriggerKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      openAndFocus("first");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      openAndFocus("last");
    }
  };

  const onServicesKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "Escape" && servicesOpen) {
      e.preventDefault();
      setServicesOpen(false);
      toggleRef.current?.focus();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const links = panelLinks();
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (index === -1) return;
    e.preventDefault();
    const next = e.key === "ArrowDown" ? (index + 1) % links.length : (index - 1 + links.length) % links.length;
    links[next]?.focus();
  };

  // Fecha quando o foco sai do grupo (Tab natural para o item seguinte do menu).
  const onServicesBlur = (e: ReactFocusEvent) => {
    if (!servicesRef.current?.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
  };

  const plainLinks = [
    { slug: "", label: t("nav.home") },
    { slug: "about", label: t("nav.about") },
    { slug: "team", label: t("nav.team") },
  ];
  const pillLinks = [
    { slug: "sell-side", label: t("nav.sellside") },
    { slug: "valuation", label: t("nav.valuation") },
  ];

  const colour = (active: boolean) => (active ? "text-accent" : "text-foreground/80");
  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: -6 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -6 },
        transition: { duration: 0.18, ease: "easeOut" as const },
      };

  const mobileItem = (active: boolean) =>
    `block px-4 py-2 font-body font-medium transition-colors hover:bg-secondary rounded-md ${
      active ? "text-accent bg-secondary" : "text-foreground"
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to={buildPath(language, "/")} className="flex shrink-0 items-center transition-opacity hover:opacity-80">
            <img src={logoHeader} alt="Lealia Advisory Partners" width={1348} height={236} decoding="async" className="h-8 w-auto" />
          </Link>

          {/* Desktop Navigation (a partir de lg: abaixo disso não cabe sem quebrar linha) */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            {plainLinks.map((link) => (
              <Link
                key={link.slug}
                to={path(link.slug)}
                className={`${PLAIN_LINK} ${colour(isActive(link.slug))}`}
                style={{ fontWeight: 400 }}
                aria-current={isActive(link.slug) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}

            {/* Serviços: link para a página geral + botão que abre o submenu */}
            <div
              ref={servicesRef}
              className="relative flex items-center"
              onMouseEnter={openOnHover}
              onMouseLeave={closeOnLeave}
              onKeyDown={onServicesKeyDown}
              onBlur={onServicesBlur}
            >
              <Link
                to={path("services")}
                className={`${PLAIN_LINK} ${colour(servicesActive)}`}
                style={{ fontWeight: 400 }}
                aria-current={isActive("services") ? "page" : undefined}
                onKeyDown={onTriggerKeyDown}
              >
                {t("nav.services")}
              </Link>
              <button
                ref={toggleRef}
                type="button"
                aria-label={copy.toggleLabel}
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                aria-controls="nav-services-panel"
                onClick={() => {
                  clearCloseTimer();
                  setServicesOpen((v) => !v);
                }}
                onKeyDown={onTriggerKeyDown}
                className={`ml-0.5 -mr-1 p-1 rounded-full transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${colour(servicesActive)}`}
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    ref={panelRef}
                    id="nav-services-panel"
                    {...panelMotion}
                    // Centragem via x do framer-motion (a classe -translate-x seria sobrescrita pelo transform do y).
                    style={{ x: "-50%" }}
                    className="absolute left-1/2 top-full pt-4 z-50"
                  >
                    <div
                      className="w-[22rem] overflow-hidden rounded-2xl border border-border/60 bg-background/95 backdrop-blur-md"
                      style={{ boxShadow: "var(--shadow-elegant)" }}
                    >
                      <div className="h-0.5 bg-accent/70" aria-hidden="true" />
                      <ul className="p-2">
                        {serviceItems.map((item) => {
                          const active = isActive(item.slug);
                          const isViewAll = item.slug === "services";
                          return (
                            <li key={item.slug} className={isViewAll ? "mt-1 border-t border-border/60 pt-1" : undefined}>
                              <Link
                                to={path(item.slug)}
                                aria-current={active ? "page" : undefined}
                                className={`group flex gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-none ${
                                  active ? "bg-secondary" : ""
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                                    active ? "bg-accent" : "bg-border group-hover:bg-accent group-focus-visible:bg-accent"
                                  }`}
                                />
                                <span className="min-w-0">
                                  <span
                                    className={`block font-body text-sm transition-colors group-hover:text-accent group-focus-visible:text-accent ${
                                      active ? "text-accent" : "text-foreground"
                                    }`}
                                  >
                                    {item.title}
                                  </span>
                                  <span className="block font-body text-xs text-muted-foreground mt-0.5">{item.description}</span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {pillLinks.map((link) => (
              <Link
                key={link.slug}
                to={path(link.slug)}
                className={`${PILL_LINK} ${colour(isActive(link.slug))}`}
                style={{ fontWeight: 400 }}
                aria-current={isActive(link.slug) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}

            {/* Language Toggle */}
            <LanguageToggle />

            {/* Contact Us button styled like btn-gold */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Magnetic>
                <Link to={buildPath(language, "/contact")} className="btn-gold whitespace-nowrap">
                  {t("nav.contact")}
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-expanded={isOpen}
            aria-controls="nav-mobile-menu"
            aria-label="Menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="nav-mobile-menu" className="lg:hidden py-4 space-y-2 max-h-[calc(100vh-5rem)] overflow-y-auto">
            {plainLinks.map((link) => (
              <Link
                key={link.slug}
                to={path(link.slug)}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(link.slug) ? "page" : undefined}
                className={mobileItem(isActive(link.slug))}
              >
                {link.label}
              </Link>
            ))}

            {/* Serviços: grupo expansível */}
            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                aria-controls="nav-mobile-services"
                onClick={() => setMobileServicesOpen((v) => !v)}
                className={`${mobileItem(servicesActive)} w-full flex items-center justify-between text-left`}
              >
                {t("nav.services")}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <ul id="nav-mobile-services" className="mt-1 ml-4 border-l border-accent/50 pl-2 space-y-1">
                  {serviceItems.map((item) => (
                    <li key={item.slug}>
                      <Link
                        to={path(item.slug)}
                        onClick={() => setIsOpen(false)}
                        aria-current={isActive(item.slug) ? "page" : undefined}
                        className={`block px-3 py-1.5 rounded-md font-body text-sm transition-colors hover:bg-secondary ${
                          isActive(item.slug) ? "text-accent bg-secondary" : "text-foreground/90"
                        }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Vender e Avaliação: botões contornados, como no desktop */}
            <div className="px-4 pt-1 grid grid-cols-2 gap-2">
              {pillLinks.map((link) => (
                <Link
                  key={link.slug}
                  to={path(link.slug)}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive(link.slug) ? "page" : undefined}
                  className={`${PILL_LINK} text-center py-2 ${isActive(link.slug) ? "text-accent bg-secondary" : "text-foreground"}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Language Toggle Mobile */}
            <div className="px-4 py-2 flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{t("nav.languageLabel")}</span>
              <LanguageToggle />
            </div>

            {/* Mobile Contact Us button styled like btn-gold */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                to={buildPath(language, "/contact")}
                onClick={() => setIsOpen(false)}
                className="btn-gold w-full text-center"
              >
                {t("nav.contact")}
              </Link>
            </motion.div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
