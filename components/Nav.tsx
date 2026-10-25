"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "./Button";
import { useQuote } from "./QuoteContext";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

export function Nav() {
  const { openQuote } = useQuote();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearMegaMenuTimer = () => {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
  };

  const scheduleMegaMenuClose = () => {
    clearMegaMenuTimer();
    hoverCloseTimer.current = setTimeout(() => {
      setActiveMegaMenu(null);
      hoverCloseTimer.current = null;
    }, 150);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      clearMegaMenuTimer();
    };
  }, []);

  const navLinks = [
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/locations", label: "Locations" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
  ];

  const desktopNavLinks = navLinks.filter((link) => !["/services", "/locations"].includes(link.href));
  const serviceMenuItems = services.slice(0, 6);
  const locationMenuItems = locations.slice(0, 8);

  return (
    <>
      <div
        className={`fixed inset-x-0 top-[18px] max-[480px]:top-3 z-[80] flex justify-center pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
        }`}
      >
        <div className="w-full mx-auto max-w-6xl px-4 max-[900px]:px-4 max-[480px]:px-3">
          {/* Nav wrapper for megamenu positioning */}
          <div
            className="relative"
            onMouseLeave={() => scheduleMegaMenuClose()}
          >
            <nav className={`pointer-events-auto relative z-10 justify-between inline-flex items-center gap-1 px-3 py-[10px] pr-3 rounded-2xl backdrop-blur-2xl backdrop-saturate-[200%] border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] w-full max-[900px]:w-full max-[900px]:justify-between max-[900px]:backdrop-blur-2xl max-[480px]:rounded-xl max-[480px]:py-2.5 max-[480px]:px-3 max-[480px]:pr-2 ${
              isScrolled
                ? "bg-[rgba(12,14,22,.85)] border-white/[0.12] shadow-[0_8px_40px_-8px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.08)_inset] max-[900px]:bg-[rgba(10,12,20,.85)] max-[900px]:border-white/15"
                : "bg-[rgba(16,18,26,.7)] border-white/[0.08] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,255,255,0.06)_inset] max-[900px]:bg-[rgba(12,14,22,.7)] max-[900px]:border-white/10"
            } ${activeMegaMenu ? "rounded-b-none border-b-transparent" : ""}`}>
              {/* Logo */}
              <a href="/" className="flex items-center px-2">
                <img
                  src="/logo-white.png"
                  alt="Akshay V T"
                  className="h-8 max-[480px]:h-7 w-auto object-contain flex-none"
                  width={72}
                  height={32}
                />
              </a>

              {/* Desktop Navigation */}
              <div className="flex items-center gap-0.5 ml-2 max-[900px]:hidden">
                <button
                  type="button"
                  onMouseEnter={() => {
                    clearMegaMenuTimer();
                    setActiveMegaMenu("services");
                  }}
                  onClick={() => setActiveMegaMenu((current) => (current === "services" ? null : "services"))}
                  aria-expanded={activeMegaMenu === "services"}
                  className={`px-[14px] py-2 rounded-lg text-[13.5px] transition-all duration-200 ${
                    activeMegaMenu === "services"
                      ? "bg-white/10 text-ink"
                      : "text-ink-2 hover:bg-white/[0.06] hover:text-ink"
                  }`}
                >
                  Services
                </button>

                <button
                  type="button"
                  onMouseEnter={() => {
                    clearMegaMenuTimer();
                    setActiveMegaMenu("locations");
                  }}
                  onClick={() => setActiveMegaMenu((current) => (current === "locations" ? null : "locations"))}
                  aria-expanded={activeMegaMenu === "locations"}
                  className={`px-[14px] py-2 rounded-lg text-[13.5px] transition-all duration-200 ${
                    activeMegaMenu === "locations"
                      ? "bg-white/10 text-ink"
                      : "text-ink-2 hover:bg-white/[0.06] hover:text-ink"
                  }`}
                >
                  Locations
                </button>

                {desktopNavLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setActiveMegaMenu(null)}
                    className="px-[14px] py-2 rounded-lg text-[13.5px] text-ink-2 transition-all duration-200 hover:bg-white/[0.06] hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}

                <div className="ml-1.5">
                  <Button variant="primary" size="sm" onClick={openQuote}>
                    Get Free Quote
                  </Button>
                </div>
              </div>

              {/* Mobile: Quote Button + Hamburger */}
              <div className="hidden max-[900px]:flex items-center gap-2">
                <Button variant="primary" size="sm" onClick={openQuote} className="max-[480px]:!px-3 max-[480px]:!py-2 max-[480px]:!text-[12px]">
                  <span className="max-[380px]:hidden">Get Quote</span>
                  <span className="hidden max-[380px]:inline">Quote</span>
                </Button>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="w-10 h-10 max-[480px]:w-9 max-[480px]:h-9 rounded-xl max-[480px]:rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 grid place-items-center text-ink transition-all duration-300 hover:bg-white/20 active:scale-95"
                  aria-label="Toggle menu"
                >
                  <div className="relative w-5 h-5">
                    <span
                      className={`absolute left-0 top-[6px] w-5 h-[2px] bg-current rounded-full transition-all duration-300 ${
                        mobileMenuOpen ? "rotate-45 top-[9px]" : ""
                      }`}
                    />
                    <span
                      className={`absolute left-0 top-[12px] w-5 h-[2px] bg-current rounded-full transition-all duration-300 ${
                        mobileMenuOpen ? "-rotate-45 top-[9px]" : ""
                      }`}
                    />
                  </div>
                </button>
              </div>
            </nav>

            {/* Services Megamenu - Full width, seamless */}
            <div
              onMouseEnter={() => clearMegaMenuTimer()}
              className={`pointer-events-auto absolute left-0 right-0 top-full z-[5] rounded-b-2xl bg-[rgba(12,14,22,.95)] backdrop-blur-2xl border border-t-0 border-white/[0.08] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] max-[900px]:hidden ${
                activeMegaMenu === "services"
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="p-6">
                <div className="grid grid-cols-[1fr_280px] gap-8">
                  {/* Services List */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/40">Services</p>
                      <a href="/services" className="text-[12px] font-medium text-accent hover:underline">
                        View all services →
                      </a>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {serviceMenuItems.map((service) => (
                        <a
                          key={service.id}
                          href={service.href}
                          className="group flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-white/[0.04]"
                        >
                          <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.06] text-[16px] transition-colors group-hover:bg-accent/15">
                            {service.icon}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[14px] font-medium text-white/90">{service.title}</p>
                            <p className="text-[12px] text-white/50 line-clamp-1">{service.description}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Featured Card */}
                  <div className="flex flex-col">
                    <div className="flex-1 rounded-2xl bg-gradient-to-br from-accent/15 via-accent/5 to-purple-500/10 border border-white/[0.06] p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="h-2 w-2 rounded-full bg-accent" />
                        <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-white/50">Featured</p>
                      </div>
                      <p className="text-[16px] font-semibold text-white leading-snug">High-performing websites for ambitious brands.</p>
                      <p className="mt-2 text-[13px] text-white/60 leading-relaxed">Fast timelines, direct communication, SEO-first approach.</p>

                      <div className="mt-5 pt-4 border-t border-white/[0.08]">
                        <ul className="space-y-2.5">
                          <li className="flex items-center gap-2 text-[13px] text-white/60">
                            <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            Conversion-first layouts
                          </li>
                          <li className="flex items-center gap-2 text-[13px] text-white/60">
                            <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            Clean, optimized code
                          </li>
                          <li className="flex items-center gap-2 text-[13px] text-white/60">
                            <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            Clear, upfront pricing
                          </li>
                        </ul>
                      </div>
                    </div>

                    <a href="/contact" className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-[14px] font-medium text-[#0d0f14] transition-colors hover:bg-white/90">
                      Get started
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Locations Megamenu - Full width, seamless */}
            <div
              onMouseEnter={() => clearMegaMenuTimer()}
              className={`pointer-events-auto absolute left-0 right-0 top-full z-[5] rounded-b-2xl bg-[rgba(12,14,22,.95)] backdrop-blur-2xl border border-t-0 border-white/[0.08] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] max-[900px]:hidden ${
                activeMegaMenu === "locations"
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="p-6">
                <div className="grid grid-cols-[1fr_240px] gap-8">
                  {/* Locations Grid */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/40">Locations</p>
                      <a href="/locations" className="text-[12px] font-medium text-accent hover:underline">
                        View all locations →
                      </a>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      {locationMenuItems.map((location) => (
                        <a
                          key={location.slug}
                          href={`/locations/${location.slug}`}
                          className="group flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-white/[0.04]"
                        >
                          <span className="text-xl">{location.flag}</span>
                          <div className="min-w-0">
                            <p className="text-[14px] font-medium text-white/90">{location.city}</p>
                            <p className="text-[11px] text-white/50">{location.country}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Featured Region */}
                  <div className="flex flex-col gap-3">
                    <a href="/locations/saudi-arabia" className="flex-1 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-emerald-600/10 border border-white/[0.06] p-4 transition-all duration-200 hover:from-emerald-500/20 hover:to-emerald-600/15">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-lg">🇸🇦</span>
                        <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-emerald-400">Saudi Hub</p>
                      </div>
                      <p className="text-[15px] font-semibold text-white">6 cities served</p>
                      <p className="mt-1 text-[12px] text-white/60 leading-relaxed">Riyadh, Jeddah, Dammam, Khobar, Mecca & Medina</p>
                      <div className="mt-3 text-[11px] font-medium text-emerald-400">View all →</div>
                    </a>

                    <div className="rounded-2xl bg-gradient-to-br from-accent/15 via-accent/5 to-purple-500/10 border border-white/[0.06] p-4">
                      <p className="text-[14px] font-semibold text-white">Remote-first delivery</p>
                      <p className="mt-1 text-[12px] text-white/60 leading-relaxed">Region-specific strategy with timezone alignment.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[75] bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-[80px] max-[480px]:top-[68px] left-4 right-4 max-[480px]:left-3 max-[480px]:right-3 z-[76] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="bg-[rgba(16,18,26,.95)] backdrop-blur-2xl border border-white/10 rounded-2xl max-[480px]:rounded-xl p-5 max-[480px]:p-4 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] max-h-[calc(100vh-100px)] overflow-y-auto">
          {/* Navigation Links */}
          <div className="flex flex-col gap-1 max-[480px]:gap-0.5 mb-4 max-[480px]:mb-3">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 max-[480px]:px-3 py-3.5 max-[480px]:py-3 rounded-xl max-[480px]:rounded-lg text-[16px] max-[480px]:text-[15px] text-ink-2 transition-all duration-300 hover:bg-white/[0.06] hover:text-ink active:scale-[0.98]"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.label}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted max-[480px]:w-4 max-[480px]:h-4">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-white/10 mb-4 max-[480px]:mb-3" />

          {/* CTA Buttons */}
          <div className="flex items-center gap-3 max-[480px]:gap-2">
            <Button variant="primary" onClick={() => { openQuote(); setMobileMenuOpen(false); }} className="flex-1 justify-center">
              Get Free Quote
            </Button>
            <a
              href="https://wa.me/919746220043"
              className="flex items-center justify-center w-12 h-12 max-[480px]:w-11 max-[480px]:h-11 rounded-xl bg-white/[0.06] border border-white/[0.1] text-white/70 transition-all duration-300 hover:bg-white/[0.1] hover:text-white active:scale-[0.98]"
              aria-label="Chat on WhatsApp"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 max-[480px]:w-[18px] max-[480px]:h-[18px]">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
