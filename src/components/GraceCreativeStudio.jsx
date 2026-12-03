"use client";

import { useEffect, useRef, useState } from "react";

function GraceCreativeStudio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [activeWorkTab, setActiveWorkTab] = useState("websites");
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isProgrammaticScroll = useRef(false);

  const smoothScrollTo = (e, href, workTabId) => {
    if (!href?.startsWith("#")) return;
    e.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    if (workTabId) {
      setActiveWorkTab(workTabId);
    }
    setMobileMenuOpen(false);

    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const targetY =
      target.getBoundingClientRect().top + window.scrollY - 16;

    if (prefersReduced) {
      window.scrollTo(0, targetY);
      return;
    }

    isProgrammaticScroll.current = true;
    const startY = window.scrollY;
    const distance = targetY - startY;
    const duration = Math.min(380, Math.max(220, Math.abs(distance) * 0.18));
    const startTime = performance.now();

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo({
        top: startY + distance * easeOutCubic(progress),
        behavior: "auto",
      });
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        isProgrammaticScroll.current = false;
      }
    };

    requestAnimationFrame(step);
  };
  const [introState, setIntroState] = useState(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return "done";
    }
    return "loading";
  });

  useEffect(() => {
    if (introState === "done") return;
    const t1 = setTimeout(() => setIntroState("fading"), 950);
    const t2 = setTimeout(() => setIntroState("done"), 1400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [introState]);

  useEffect(() => {
    let rafId = null;
    const updateScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollY(y);
      setScrollProgress(docHeight > 0 ? (y / docHeight) * 100 : 0);

      if (!isProgrammaticScroll.current) {
        const sections = [
          ["video", "work-video"],
          ["graphics", "work-graphics"],
          ["websites", "work-websites"],
        ];
        for (const [id, elId] of sections) {
          const el = document.getElementById(elId);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.45) {
              setActiveWorkTab(id);
              break;
            }
          }
        }
      }
      rafId = null;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setReelOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="flex h-full w-full flex-col items-center bg-[#e5dccb] font-['Poppins']">
      {introState !== "done" && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-[#1a3530] transition-all duration-500 ${
            introState === "fading"
              ? "opacity-0 -translate-y-3 pointer-events-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          <div className="relative flex h-20 w-20 items-center justify-center">
            <img
              className="animate-spin-slow h-16 w-16 object-contain"
              src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/rlfukvvjiyppjjbxnwa7.png"
              alt=""
            />
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="font-['Poppins'] text-[22px] font-[700] tracking-[0.35em] text-[#f3ede2]">
              GRACE
            </span>
            <span className="font-['Poppins'] text-[10px] font-[500] tracking-[0.4em] text-[#e3c38e]">
              CREATIVE STUDIO
            </span>
          </div>
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#2b4d46]">
            <div className="animate-load-bar h-full w-full bg-[#e3c38e]" />
          </div>
        </div>
      )}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#e3c38e] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <header className="flex w-full max-w-[1280px] flex-col px-10 py-6 mobile:px-5">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 flex-none items-center justify-center bg-[#1a3530] rounded-tl-[14px] rounded-br-[14px] rounded-tr-[4px] rounded-bl-[4px] transition-transform duration-300 hover:rotate-3">
              <img
                className="h-7 w-7 flex-none object-contain"
                src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/rlfukvvjiyppjjbxnwa7.png"
                alt="Grace Creative Studio logo"
              />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-['Poppins'] text-[18px] font-[700] leading-[20px] tracking-[0.3em] text-[#1a3530]">
                GRACE
              </span>
              <span className="font-['Poppins'] text-[9px] font-[500] leading-[14px] tracking-[0.35em] text-[#8a5e1e]">
                CREATIVE STUDIO
              </span>
            </div>
          </div>
          <nav className="flex items-center gap-8 mobile:hidden">
            {[
              ["Services", "#services"],
              ["Work", "#work"],
              ["Process", "#process"],
              ["Team", "#team"],
              ["Pricing", "#pricing"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={(e) => smoothScrollTo(e, href)}
                className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#1a3530] transition-colors hover:text-[#8A5E1E]"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => smoothScrollTo(e, "#contact")}
              className="group flex items-center gap-2 rounded-[9999px] bg-[#1a3530] px-5 py-3 transition-colors hover:bg-[#244A43] mobile:hidden"
            >
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#f3ede2]">
                Book a call
              </span>
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#e3c38e] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                ↘
              </span>
            </a>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="hidden mobile:flex h-11 w-11 items-center justify-center rounded-full bg-[#1a3530] text-[#e3c38e] transition-colors hover:bg-[#244A43]"
            >
              <span className="text-[18px] leading-none">
                {mobileMenuOpen ? "✕" : "☰"}
              </span>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav className="hidden mobile:flex flex-col gap-3 mt-4 rounded-2xl bg-[#1a3530] p-5 animate-modal-pop">
            {[
              ["Services", "#services"],
              ["Work", "#work"],
              ["Process", "#process"],
              ["Team", "#team"],
              ["Pricing", "#pricing"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={(e) => smoothScrollTo(e, href)}
                className="font-['Poppins'] text-[15px] font-[500] text-[#f3ede2] py-1.5 border-b border-[#2c4e47] last:border-none"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => smoothScrollTo(e, "#contact")}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#e3c38e] px-5 py-3 font-['Poppins'] text-[14px] font-[600] text-[#1a3530]"
            >
              <span>Book a call</span>
              <span>↘</span>
            </a>
          </nav>
        )}
      </header>
      <section className="flex w-full max-w-[1280px] gap-5 px-10 pb-5 items-stretch mobile:flex-col mobile:px-5">
        <div className="flex grow shrink-0 basis-0 flex-col items-start justify-between overflow-hidden bg-[#1a3530] px-14 py-14 relative gap-12 rounded-tl-[72px] rounded-br-[72px] rounded-tr-[20px] rounded-bl-[20px] mobile:basis-auto mobile:w-full mobile:px-6 mobile:py-10">
          <div className="animate-hero-1 flex h-2 w-40 flex-none items-start bg-[repeating-linear-gradient(115deg,#E3C38E_0_2px,transparent_2px_6px)]" />
          <div className="flex flex-col items-start gap-6 relative z-10">
            <span className="animate-hero-1 font-['Poppins'] text-[13px] font-[600] leading-[19.5px] tracking-[0.3em] text-[#e3c38e]">
              ADDIS ABABA · CREATIVE STUDIO
            </span>
            <h1 className="animate-hero-2 max-w-[640px] font-['Poppins'] text-[68px] font-[700] leading-[72px] tracking-[-0.02em] text-[#f3ede2] mobile:text-[42px] mobile:leading-[46px]">
              Creativity that moves brands.
            </h1>
            <span className="animate-hero-3 max-w-[520px] font-['Poppins'] text-[18px] font-[400] leading-[30px] text-[#d9d1c0]">
              Video, graphics, websites and copy from one team, so your brand
              looks the same everywhere your customers see it.
            </span>
          </div>
          <div className="animate-hero-4 flex flex-wrap items-center gap-3 relative z-10">
            <a
              href="#work"
              onClick={(e) => smoothScrollTo(e, "#work")}
              className="group flex items-center gap-3 rounded-[9999px] bg-[#e3c38e] px-6 py-4 transition-colors hover:bg-[#EDD3A6]"
            >
              <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#1a3530]">
                See our work
              </span>
              <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#1a3530] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                ↘
              </span>
            </a>
            <a
              href="#pricing"
              onClick={(e) => smoothScrollTo(e, "#pricing")}
              className="flex items-center rounded-[9999px] border border-solid border-[#e3c38e] px-6 py-4 transition-colors hover:bg-[#244A43]"
            >
              <span className="font-['Poppins'] text-[15px] font-[500] leading-[22.5px] text-[#f3ede2]">
                View packages
              </span>
            </a>
          </div>
          <img
            className="h-[420px] w-[420px] flex-none object-contain absolute -right-24 -bottom-20 opacity-20 mobile:hidden pointer-events-none will-change-transform"
            style={{
              transform: `translate3d(0, ${Math.min(scrollY * 0.12, 60)}px, 0) rotate(${scrollY * 0.04}deg)`,
            }}
            src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/rlfukvvjiyppjjbxnwa7.png"
            alt=""
          />
        </div>
        <div className="flex w-[380px] flex-none flex-col items-start gap-5 mobile:w-full mobile:flex-none">
          <div className="animate-hero-2 flex w-full flex-col items-start justify-end gap-2 overflow-hidden bg-[#e3c38e] px-8 py-8 grow rounded-tr-[56px] rounded-bl-[56px] rounded-tl-[16px] rounded-br-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="font-['Poppins'] text-[44px] font-[700] leading-[48px] text-[#1a3530]">
              4-in-1
            </span>
            <span className="font-['Poppins'] text-[15px] font-[500] leading-[23px] text-[#1a3530]">
              Marketing, branding, web and restaurant digital menus under one
              roof.
            </span>
          </div>
          <div className="animate-hero-3 flex w-full flex-col items-start gap-4 bg-[#f3ede2] px-8 py-8 rounded-tl-[16px] rounded-br-[56px] rounded-tr-[16px] rounded-bl-[16px]">
            <span className="font-['Poppins'] text-[12px] font-[600] leading-[18px] tracking-[0.25em] text-[#8a5e1e]">
              WE VALUE
            </span>
            <div className="flex flex-wrap items-start gap-2">
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[19.5px] text-[#1a3530] rounded-full border border-solid border-[#1A3530] px-3 py-1 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]">
                Creativity
              </span>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[19.5px] text-[#1a3530] rounded-full border border-solid border-[#1A3530] px-3 py-1 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]">
                Professionalism
              </span>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[19.5px] text-[#1a3530] rounded-full border border-solid border-[#1A3530] px-3 py-1 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]">
                Collaboration
              </span>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[19.5px] text-[#1a3530] rounded-full border border-solid border-[#1A3530] px-3 py-1 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]">
                Innovation
              </span>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[19.5px] text-[#1a3530] rounded-full border border-solid border-[#1A3530] px-3 py-1 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]">
                Integrity
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        id="services"
        className="flex w-full max-w-[1280px] flex-col items-start gap-8 px-10 py-20 mobile:px-5 mobile:py-14"
      >
        <div className="flex w-full items-end justify-between gap-6 mobile:flex-col mobile:items-start">
          <div className="flex items-start gap-5">
            <div className="flex h-12 w-12 flex-none items-start bg-[#1a3530] rounded-tl-[24px] rounded-br-[24px] rounded-tr-[4px] rounded-bl-[4px]" />
            <div className="flex flex-col items-start gap-1">
              <h2 className="font-['Poppins'] text-[40px] font-[700] leading-[46px] text-[#1a3530] mobile:text-[30px] mobile:leading-[36px] mobile:tracking-normal">
                What we do
              </h2>
              <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#8a5e1e]">
                የምንሰጣቸው አገልግሎቶች
              </span>
            </div>
          </div>
          <span className="max-w-[400px] font-['Poppins'] text-[16px] font-[400] leading-[26px] text-[#3a4a45]">
            Four services, one team. Pick one, or let us run your whole brand
            presence.
          </span>
        </div>
        <div className="w-full items-start gap-5 grid grid-cols-4 mobile:grid-cols-1">
          <div className="flex flex-col items-start gap-5 self-stretch bg-[#1a3530] px-7 py-7 rounded-tl-[16px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="h-9 w-9 flex-none font-['Poppins'] text-[14px] font-[700] leading-[21px] text-[#1a3530] flex items-center justify-center rounded-full bg-[#E3C38E]">
              A
            </span>
            <span className="font-['Poppins'] text-[20px] font-[700] leading-[26px] text-[#f3ede2]">
              Digital Marketing &amp; Video
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[24px] text-[#d9d1c0]">
              Social content strategy, short-form &amp; promo videos, Reels
              campaigns, monthly content calendar.
            </span>
          </div>
          <div className="flex flex-col items-start gap-5 self-stretch bg-[#e3c38e] px-7 py-7 rounded-tl-[16px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="h-9 w-9 flex-none font-['Poppins'] text-[14px] font-[700] leading-[21px] text-[#e3c38e] flex items-center justify-center rounded-full bg-[#1A3530]">
              B
            </span>
            <span className="font-['Poppins'] text-[20px] font-[700] leading-[26px] text-[#1a3530]">
              Graphic Design &amp; Branding
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[24px] text-[#1a3530]">
              Social graphics, posters &amp; ads, logo and brand identity, brand
              visual guidelines.
            </span>
          </div>
          <div className="flex flex-col items-start gap-5 self-stretch bg-[#f3ede2] px-7 py-7 rounded-tl-[16px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="h-9 w-9 flex-none font-['Poppins'] text-[14px] font-[700] leading-[21px] text-[#e3c38e] flex items-center justify-center rounded-full bg-[#1A3530]">
              C
            </span>
            <span className="font-['Poppins'] text-[20px] font-[700] leading-[26px] text-[#1a3530]">
              Website Design &amp; Development
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[24px] text-[#3a4a45]">
              Business and corporate sites, responsive design, online shops,
              visual and content integration.
            </span>
          </div>
          <div className="flex flex-col items-start gap-5 self-stretch bg-[#1a3530] px-7 py-7 rounded-tl-[16px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="h-9 w-9 flex-none font-['Poppins'] text-[14px] font-[700] leading-[21px] text-[#1a3530] flex items-center justify-center rounded-full bg-[#E3C38E]">
              D
            </span>
            <span className="font-['Poppins'] text-[20px] font-[700] leading-[26px] text-[#f3ede2]">
              Restaurant Digital Menus
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[24px] text-[#d9d1c0]">
              QR code menus and menu apps in your own brand colors. No
              reprinting when prices change.
            </span>
          </div>
        </div>
      </section>
      <section
        id="work"
        className="flex w-full flex-col items-center bg-[#1a3530] py-20 mobile:py-14"
      >
        <div className="flex w-full max-w-[1280px] flex-col items-start gap-10 px-10 mobile:px-5">
          <div className="flex w-full items-end justify-between gap-6 mobile:flex-col mobile:items-start">
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 flex-none items-start bg-[#e3c38e] rounded-tl-[24px] rounded-br-[24px] rounded-tr-[4px] rounded-bl-[4px]" />
              <div className="flex flex-col items-start gap-1">
                <h2 className="font-['Poppins'] text-[40px] font-[700] leading-[46px] text-[#f3ede2] mobile:text-[30px] mobile:leading-[36px] mobile:tracking-normal">
                  Selected work
                </h2>
                <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#e3c38e]">
                  የሥራ ናሙናዎቻችን
                </span>
              </div>
            </div>
            <div className="flex items-center gap-10 mobile:gap-6">
              <div className="flex flex-col items-start">
                <span className="font-['Poppins'] text-[32px] font-[700] leading-[36px] text-[#e3c38e]">
                  10
                </span>
                <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#d9d1c0]">
                  brands served
                </span>
              </div>
              <div className="flex flex-col items-start">
                <span className="font-['Poppins'] text-[32px] font-[700] leading-[36px] text-[#e3c38e]">
                  5
                </span>
                <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#d9d1c0]">
                  disciplines
                </span>
              </div>
              <div className="flex flex-col items-start">
                <span className="font-['Poppins'] text-[32px] font-[700] leading-[36px] text-[#e3c38e]">
                  1
                </span>
                <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#d9d1c0]">
                  team
                </span>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-wrap items-center gap-2 rounded-[9999px] bg-[#244a43] px-2 py-2 mobile:rounded-3xl">
            {[
              { id: "websites", href: "#work-websites", label: "01 Websites", count: 3 },
              { id: "graphics", href: "#work-graphics", label: "02 Graphic Design", count: 6 },
              { id: "video", href: "#work-video", label: "03 Video & Strategy", count: 8 },
            ].map((tab) => {
              const isActive = activeWorkTab === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.href}
                  onClick={(e) => smoothScrollTo(e, tab.href, tab.id)}
                  className={`flex items-center gap-2 rounded-[9999px] px-5 py-3 transition-all duration-300 ${
                    isActive ? "bg-[#e3c38e] shadow-sm scale-[1.02]" : "hover:bg-[#2E5A52]"
                  }`}
                >
                  <span
                    className={`font-['Poppins'] text-[14px] leading-[21px] ${
                      isActive
                        ? "font-[600] text-[#1a3530]"
                        : "font-[500] text-[#f3ede2]"
                    }`}
                  >
                    {tab.label}
                  </span>
                  <span
                    className={`font-['Poppins'] text-[11px] font-[600] leading-[16.5px] rounded-full px-2 ${
                      isActive
                        ? "bg-[#1A3530] text-[#e3c38e]"
                        : "bg-[#3B5C55] text-[#f3ede2]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </a>
              );
            })}
          </div>
          <div id="work-websites" className="flex w-full flex-col items-start gap-6">
            <div className="flex w-full items-end justify-between border-t border-solid border-[#3b5c55] pt-6 gap-4 mobile:flex-col mobile:items-start">
              <div className="flex items-end gap-4">
                <span className="font-['Poppins'] text-[48px] font-[700] leading-[48px] text-[#e3c38e]">
                  01
                </span>
                <div className="flex flex-col items-start">
                  <span className="font-['Poppins'] text-[28px] font-[700] leading-[34px] text-[#f3ede2]">
                    Websites
                  </span>
                  <span className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#d9d1c0]">
                    Shops, business sites and landing pages
                  </span>
                </div>
              </div>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[19.5px] text-[#e3c38e]">
                3 projects
              </span>
            </div>
            <div className="w-full items-start gap-5 grid grid-cols-3 mobile:grid-cols-1">
              <div className="flex flex-col items-start gap-4 self-stretch">
                <a
                  href="https://trustmarket-com.netlify.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-start overflow-hidden rounded-tl-[32px] rounded-tr-[12px] rounded-bl-[12px] rounded-br-[12px]"
                >
                  <img
                    className="grow shrink-0 basis-0 self-stretch object-cover aspect-video transition-transform duration-300 hover:scale-105"
                    src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/jcghecpluy6pkenmecen.jpg"
                    alt="Trust Market website"
                  />
                </a>
                <div className="flex w-full items-start justify-between gap-3">
                  <div className="flex flex-col items-start">
                    <span className="font-['Poppins'] text-[18px] font-[700] leading-[27px] text-[#f3ede2]">
                      Trust Market
                    </span>
                    <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#d9d1c0]">
                      E-commerce · clothing, shoes &amp; watches
                    </span>
                  </div>
                  <a
                    href="https://trustmarket-com.netlify.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-['Poppins'] text-[12px] font-[600] leading-[18px] text-[#1a3530] rounded-full bg-[#E3C38E] px-3 py-1 transition-colors hover:bg-[#EDD3A6]"
                  >
                    Live ↗
                  </a>
                </div>
              </div>
              <div className="flex flex-col items-start gap-4">
                <a
                  href="https://hulu-rent-xqpm.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-start overflow-hidden rounded-xl"
                >
                  <img
                    className="grow shrink-0 basis-0 self-stretch object-cover aspect-video object-top transition-transform duration-300 hover:scale-105"
                    src="https://res.cloudinary.com/subframe/image/upload/v1796288469/uploads/47355/wgwpkdvmq5g1yfnbg9q3.jpg"
                    alt="HuluRent website"
                  />
                </a>
                <div className="flex w-full items-start justify-between gap-3">
                  <div className="flex flex-col items-start">
                    <span className="font-['Poppins'] text-[18px] font-[700] leading-[27px] text-[#f3ede2]">
                      HuluRent
                    </span>
                    <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#d9d1c0]">
                      Rental marketplace · Addis Ababa
                    </span>
                  </div>
                  <a
                    href="https://hulu-rent-xqpm.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-['Poppins'] text-[12px] font-[600] leading-[18px] text-[#1a3530] rounded-full bg-[#E3C38E] px-3 py-1 transition-colors hover:bg-[#EDD3A6]"
                  >
                    Live ↗
                  </a>
                </div>
              </div>
              <div className="flex flex-col items-start gap-4 self-stretch">
                <a
                  href="https://cafe-chi-nine.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-start overflow-hidden rounded-tl-[12px] rounded-tr-[32px] rounded-bl-[12px] rounded-br-[12px]"
                >
                  <img
                    className="grow shrink-0 basis-0 self-stretch object-cover aspect-video object-top transition-transform duration-300 hover:scale-105"
                    src="/xleo-cafe.png"
                    alt="XLEO Cafe website"
                  />
                </a>
                <div className="flex w-full items-start justify-between gap-3">
                  <div className="flex flex-col items-start">
                    <span className="font-['Poppins'] text-[18px] font-[700] leading-[27px] text-[#f3ede2]">
                      XLEO Cafe
                    </span>
                    <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#d9d1c0]">
                      Café &amp; digital menu · Addis Ababa
                    </span>
                  </div>
                  <a
                    href="https://cafe-chi-nine.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-['Poppins'] text-[12px] font-[600] leading-[18px] text-[#1a3530] rounded-full bg-[#E3C38E] px-3 py-1 transition-colors hover:bg-[#EDD3A6]"
                  >
                    Live ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div id="work-graphics" className="flex w-full flex-col items-start gap-6 pt-8">
            <div className="flex w-full items-end justify-between border-t border-solid border-[#3b5c55] pt-6 gap-4 mobile:flex-col mobile:items-start">
              <div className="flex items-end gap-4">
                <span className="font-['Poppins'] text-[48px] font-[700] leading-[48px] text-[#e3c38e]">
                  02
                </span>
                <div className="flex flex-col items-start">
                  <span className="font-['Poppins'] text-[28px] font-[700] leading-[34px] text-[#f3ede2]">
                    Graphic Design &amp; Branding
                  </span>
                  <span className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#d9d1c0]">
                    Social ads, brand identity and Amharic typography
                  </span>
                </div>
              </div>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[19.5px] text-[#e3c38e]">
                6 projects
              </span>
            </div>
            <div className="flex w-full items-start justify-between mobile:flex-col mobile:gap-6">
              <div className="flex flex-col items-start gap-3 w-[21.6%] mobile:w-full mobile:flex-none">
                <div className="flex w-full items-start overflow-hidden rounded-tl-[32px] rounded-br-[32px] rounded-tr-[12px] rounded-bl-[12px]">
                  <img
                    className="grow shrink-0 basis-0 self-stretch object-cover aspect-[914/1147] transition-transform duration-300 hover:scale-105"
                    src="https://res.cloudinary.com/subframe/image/upload/v1796287028/uploads/47355/sodvn2n5k7uuv9whjovi.jpg"
                    alt="Trust Market sneakers ad"
                  />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] text-[#f3ede2]">
                    Trust Market
                  </span>
                  <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#e3c38e]">
                    Sneakers ad
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-start gap-3 w-[27.1%] mobile:w-full mobile:flex-none">
                <div className="flex w-full items-start overflow-hidden rounded-tl-[32px] rounded-br-[32px] rounded-tr-[12px] rounded-bl-[12px]">
                  <img
                    className="grow shrink-0 basis-0 self-stretch object-cover aspect-square transition-transform duration-300 hover:scale-105"
                    src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/isibfkphgsjmjf6jvyhd.jpg"
                    alt="Trust Market watch ad"
                  />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] text-[#f3ede2]">
                    Trust Market
                  </span>
                  <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#e3c38e]">
                    Watch · Best Seller ad
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-start gap-3 w-[47.9%] mobile:w-full mobile:flex-none">
                <div className="flex w-full items-start overflow-hidden rounded-tl-[32px] rounded-br-[32px] rounded-tr-[12px] rounded-bl-[12px]">
                  <img
                    className="grow shrink-0 basis-0 self-stretch object-cover aspect-[2187/1241] transition-transform duration-300 hover:scale-105"
                    src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/exoguneii6t8fdcyx1ub.jpg"
                    alt="Trust Market business card"
                  />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] text-[#f3ede2]">
                    Trust Market
                  </span>
                  <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#e3c38e]">
                    Business card · Brand identity
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col items-start gap-5">
            <div className="flex w-full items-start justify-between mobile:flex-col mobile:gap-6">
              <div className="flex flex-col items-start gap-3 w-[27%] mobile:w-full mobile:flex-none">
                <div className="flex w-full items-start overflow-hidden rounded-tl-[32px] rounded-br-[32px] rounded-tr-[12px] rounded-bl-[12px]">
                  <img
                    className="grow shrink-0 basis-0 self-stretch object-cover aspect-square transition-transform duration-300 hover:scale-105"
                    src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/zhfii9jakfue944zhx79.jpg"
                    alt="Tsi Epoxy social media post"
                  />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] text-[#f3ede2]">
                    Tsi Epoxy
                  </span>
                  <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#e3c38e]">
                    Social media post
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-start gap-3 w-[48%] mobile:w-full mobile:flex-none">
                <div className="flex w-full items-start overflow-hidden rounded-tl-[32px] rounded-br-[32px] rounded-tr-[12px] rounded-bl-[12px]">
                  <img
                    className="grow shrink-0 basis-0 self-stretch object-cover aspect-video transition-transform duration-300 hover:scale-105"
                    src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/q1eajzbbjdogtze9b7ef.jpg"
                    alt="Educational Thumbnail"
                  />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] text-[#f3ede2]">
                    Educational Thumbnail
                  </span>
                  <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#e3c38e]">
                    Amharic typography
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-start gap-3 w-[21.6%] mobile:w-full mobile:flex-none">
                <div className="flex w-full items-start overflow-hidden rounded-tl-[32px] rounded-br-[32px] rounded-tr-[12px] rounded-bl-[12px]">
                  <img
                    className="grow shrink-0 basis-0 self-stretch object-cover aspect-[1354/1695] transition-transform duration-300 hover:scale-105"
                    src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/x4ifyhkwlrn1tymvbkeq.jpg"
                    alt="Amharic Poster"
                  />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] text-[#f3ede2]">
                    Amharic Poster
                  </span>
                  <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#e3c38e]">
                    Typography-led poster
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div id="work-video" className="flex w-full flex-col items-start gap-5 pt-8">
            <div className="flex w-full items-end justify-between border-t border-solid border-[#3b5c55] pt-6 gap-4 mobile:flex-col mobile:items-start">
              <div className="flex items-end gap-4">
                <span className="font-['Poppins'] text-[48px] font-[700] leading-[48px] text-[#e3c38e]">
                  03
                </span>
                <div className="flex flex-col items-start">
                  <span className="font-['Poppins'] text-[28px] font-[700] leading-[34px] text-[#f3ede2]">
                    Video &amp; Strategy
                  </span>
                  <span className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#d9d1c0]">
                    Filming, ad scripts and TikTok content plans
                  </span>
                </div>
              </div>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[19.5px] text-[#e3c38e]">
                8 clients
              </span>
            </div>
            <div className="w-full items-start gap-5 grid grid-cols-3 mobile:grid-cols-1">
              <div className="group flex min-h-[420px] flex-col items-start justify-end self-stretch overflow-hidden px-7 py-7 relative rounded-tl-[48px] rounded-tr-[16px] rounded-bl-[16px] rounded-br-[16px]">
                <img
                  className="w-full flex-none absolute inset-0 h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/dbmbl1duob7urwpygpqg.jpg"
                  alt="Video production reel"
                />
                <div className="flex items-start absolute inset-0 bg-[linear-gradient(180deg,rgba(26,53,48,0)_30%,rgba(26,53,48,0.95)_100%)]" />
                <div className="flex flex-col items-start gap-3 relative">
                  <span className="font-['Poppins'] text-[12px] font-[600] leading-[18px] tracking-[0.25em] text-[#e3c38e]">
                    VIDEO
                  </span>
                  <span className="font-['Poppins'] text-[22px] font-[700] leading-[28px] text-[#f3ede2]">
                    Reels, product films and event promos
                  </span>
                  <button
                    type="button"
                    onClick={() => setReelOpen(true)}
                    className="flex items-center gap-2 rounded-[9999px] bg-[#e3c38e] px-4 py-2 transition-colors hover:bg-[#EDD3A6]"
                  >
                    <span className="font-['Poppins'] text-[13px] font-[600] leading-[19.5px] text-[#1a3530]">
                      ▶ Watch the reel
                    </span>
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-start gap-4 self-stretch rounded-2xl bg-[#244a43] px-7 py-7">
                <span className="font-['Poppins'] text-[12px] font-[600] leading-[18px] tracking-[0.25em] text-[#e3c38e]">
                  AD SCRIPTS
                </span>
                <span className="font-['Poppins'] text-[22px] font-[700] leading-[28px] text-[#f3ede2]">
                  9 ad concepts for 4 brands
                </span>
                <div className="flex w-full flex-col items-start">
                  <div className="flex w-full items-center justify-between border-b border-solid border-[#3b5c55] py-3">
                    <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#f3ede2]">
                      Lalo Bakery Solutions
                    </span>
                    <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#e3c38e]">
                      3
                    </span>
                  </div>
                  <div className="flex w-full items-center justify-between border-b border-solid border-[#3b5c55] py-3">
                    <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#f3ede2]">
                      Beti Beauty Supply
                    </span>
                    <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#e3c38e]">
                      3
                    </span>
                  </div>
                  <div className="flex w-full items-center justify-between border-b border-solid border-[#3b5c55] py-3">
                    <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#f3ede2]">
                      Lalo Fixtec Ethiopia
                    </span>
                    <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#e3c38e]">
                      2
                    </span>
                  </div>
                  <div className="flex w-full items-center justify-between py-3">
                    <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#f3ede2]">
                      Deluxe Properties
                    </span>
                    <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#e3c38e]">
                      1
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start gap-4 self-stretch bg-[#e3c38e] px-7 py-7 rounded-tl-[16px] rounded-tr-[16px] rounded-bl-[16px] rounded-br-[48px]">
                <span className="font-['Poppins'] text-[12px] font-[600] leading-[18px] tracking-[0.25em] text-[#1a3530]">
                  TIKTOK STRATEGY
                </span>
                <span className="font-['Poppins'] text-[22px] font-[700] leading-[28px] text-[#1a3530]">
                  Content plans that bring bookings
                </span>
                <div className="flex w-full flex-col items-start">
                  <div className="flex w-full items-center justify-between border-b border-solid border-[#c9a66c] py-3">
                    <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#1a3530]">
                      Abrsh Decor &amp; Event
                    </span>
                    <span className="font-['Poppins'] text-[12px] font-[500] leading-[18px] text-[#1a3530]">
                      @abrsh_decor
                    </span>
                  </div>
                  <div className="flex w-full items-center justify-between border-b border-solid border-[#c9a66c] py-3">
                    <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#1a3530]">
                      Kana Event &amp; Planning
                    </span>
                    <span className="font-['Poppins'] text-[12px] font-[500] leading-[18px] text-[#1a3530]">
                      Adama
                    </span>
                  </div>
                  <div className="flex w-full items-center justify-between border-b border-solid border-[#c9a66c] py-3">
                    <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#1a3530]">
                      Decor Content Marketing
                    </span>
                    <span className="font-['Poppins'] text-[12px] font-[500] leading-[18px] text-[#1a3530]">
                      30-day funnel
                    </span>
                  </div>
                  <div className="flex w-full items-center justify-between py-3">
                    <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#1a3530]">
                      Baltna Shop
                    </span>
                    <span className="font-['Poppins'] text-[12px] font-[500] leading-[18px] text-[#1a3530]">
                      Growth
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="process"
        className="flex w-full max-w-[1280px] flex-col items-start gap-8 px-10 pt-20 pb-10 mobile:px-5 mobile:pt-14"
      >
        <div className="flex items-start gap-5">
          <div className="flex h-12 w-12 flex-none items-start bg-[#1a3530] rounded-tl-[24px] rounded-br-[24px] rounded-tr-[4px] rounded-bl-[4px]" />
          <div className="flex flex-col items-start gap-1">
            <h2 className="font-['Poppins'] text-[40px] font-[700] leading-[46px] text-[#1a3530] mobile:text-[30px] mobile:leading-[36px] mobile:tracking-normal">
              How we work
            </h2>
            <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#8a5e1e]">
              የሥራ ሂደታችን
            </span>
          </div>
        </div>
        <div className="w-full items-start gap-5 grid grid-cols-4 mobile:grid-cols-1">
          <div className="flex flex-col items-start gap-3 self-stretch bg-[#f3ede2] px-7 py-7 rounded-tl-[16px] rounded-br-[40px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="font-['Poppins'] text-[44px] font-[700] leading-[48px] text-[#9a6e2c]">
              01
            </span>
            <span className="font-['Poppins'] text-[18px] font-[700] leading-[24px] text-[#1a3530]">
              Discovery &amp; Consultation
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[23px] text-[#3a4a45]">
              We learn your goals, your customers and what success looks like.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 self-stretch bg-[#f3ede2] px-7 py-7 rounded-tl-[16px] rounded-br-[40px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="font-['Poppins'] text-[44px] font-[700] leading-[48px] text-[#9a6e2c]">
              02
            </span>
            <span className="font-['Poppins'] text-[18px] font-[700] leading-[24px] text-[#1a3530]">
              Research &amp; Analysis
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[23px] text-[#3a4a45]">
              Audience, competitors, market trends and where your brand stands
              today.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 self-stretch bg-[#f3ede2] px-7 py-7 rounded-tl-[16px] rounded-br-[40px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="font-['Poppins'] text-[44px] font-[700] leading-[48px] text-[#9a6e2c]">
              03
            </span>
            <span className="font-['Poppins'] text-[18px] font-[700] leading-[24px] text-[#1a3530]">
              Strategy &amp; Planning
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[23px] text-[#3a4a45]">
              Content ideas, creative direction and a monthly content calendar.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 self-stretch bg-[#1a3530] px-7 py-7 rounded-tl-[16px] rounded-br-[40px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="font-['Poppins'] text-[44px] font-[700] leading-[48px] text-[#e3c38e]">
              04
            </span>
            <span className="font-['Poppins'] text-[18px] font-[700] leading-[24px] text-[#f3ede2]">
              Creative Production
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[23px] text-[#d9d1c0]">
              We shoot, design and write everything we agreed on, then ship it.
            </span>
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-3 pt-4">
          <span className="font-['Poppins'] text-[13px] font-[600] leading-[19.5px] tracking-[0.2em] text-[#8a5e1e]">
            WE WORK WITH
          </span>
          <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#1a3530] rounded-full border border-solid border-[#1A3530] px-4 py-2 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]">
            Restaurants &amp; Cafés
          </span>
          <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#1a3530] rounded-full border border-solid border-[#1A3530] px-4 py-2 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]">
            Cosmetics &amp; Beauty Salons
          </span>
          <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#1a3530] rounded-full border border-solid border-[#1A3530] px-4 py-2 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]">
            Fashion &amp; Clothing
          </span>
          <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#1a3530] rounded-full border border-solid border-[#1A3530] px-4 py-2 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]">
            Furniture &amp; Decor
          </span>
          <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#1a3530] rounded-full border border-solid border-[#1A3530] px-4 py-2 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]">
            Pharmacies &amp; Clinics
          </span>
        </div>
      </section>
      <section
        id="team"
        className="flex w-full max-w-[1280px] flex-col items-start gap-8 px-10 py-10 mobile:px-5"
      >
        <div className="flex items-start gap-5">
          <div className="flex h-12 w-12 flex-none items-start bg-[#1a3530] rounded-tl-[24px] rounded-br-[24px] rounded-tr-[4px] rounded-bl-[4px]" />
          <div className="flex flex-col items-start gap-1">
            <h2 className="font-['Poppins'] text-[40px] font-[700] leading-[46px] text-[#1a3530] mobile:text-[30px] mobile:leading-[36px] mobile:tracking-normal">
              The team
            </h2>
            <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#8a5e1e]">
              ቡድናችን
            </span>
          </div>
        </div>
        <div className="w-full items-start gap-5 grid grid-cols-2 mobile:grid-cols-1">
          <div className="flex items-center gap-5 self-stretch bg-[#f3ede2] px-6 py-6 rounded-tl-[16px] rounded-br-[40px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="h-16 w-16 flex-none font-['Poppins'] text-[20px] font-[700] leading-[30px] text-[#e3c38e] flex items-center justify-center rounded-full border-[3px] border-solid border-[#E3C38E] bg-[#1A3530]">
              NW
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <span className="font-['Poppins'] text-[17px] font-[700] leading-[25.5px] text-[#1a3530]">
                Natnael Wasihun
              </span>
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#8a5e1e]">
                Graphic Designer
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#3a4a45]">
                Addis Ababa
              </span>
            </div>
          </div>
          <div className="flex items-center gap-5 self-stretch bg-[#f3ede2] px-6 py-6 rounded-tl-[16px] rounded-br-[40px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="h-16 w-16 flex-none font-['Poppins'] text-[20px] font-[700] leading-[30px] text-[#e3c38e] flex items-center justify-center rounded-full border-[3px] border-solid border-[#E3C38E] bg-[#1A3530]">
              ET
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <span className="font-['Poppins'] text-[17px] font-[700] leading-[25.5px] text-[#1a3530]">
                Eyuel Teshome
              </span>
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#8a5e1e]">
                Social Media Marketer
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#3a4a45]">
                Adama · Mezigeb Digital
              </span>
            </div>
          </div>
          <div className="flex items-center gap-5 self-stretch bg-[#f3ede2] px-6 py-6 rounded-tl-[16px] rounded-br-[40px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="h-16 w-16 flex-none font-['Poppins'] text-[20px] font-[700] leading-[30px] text-[#e3c38e] flex items-center justify-center rounded-full border-[3px] border-solid border-[#E3C38E] bg-[#1A3530]">
              MW
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <span className="font-['Poppins'] text-[17px] font-[700] leading-[25.5px] text-[#1a3530]">
                Muluberhan W/Gabriel
              </span>
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#8a5e1e]">
                Copywriter &amp; Concepts
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#3a4a45]">
                Advertising Strategist
              </span>
            </div>
          </div>
          <div className="flex items-center gap-5 bg-[#f3ede2] px-6 py-6 rounded-tl-[16px] rounded-br-[40px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <span className="h-16 w-16 flex-none font-['Poppins'] text-[20px] font-[700] leading-[30px] text-[#e3c38e] flex items-center justify-center rounded-full border-[3px] border-solid border-[#E3C38E] bg-[#1A3530]">
              LZ
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <span className="font-['Poppins'] text-[17px] font-[700] leading-[25.5px] text-[#1a3530]">
                Leoul Zerihun
              </span>
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#8a5e1e]">
                Web Developer
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#3a4a45]">
                Websites &amp; web apps
              </span>
            </div>
          </div>
        </div>
        <span className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#3a4a45]">
          Plus our video editor and videographer.
        </span>
      </section>
      <section
        id="pricing"
        className="flex w-full max-w-[1280px] flex-col items-start gap-8 px-10 pt-10 pb-20 mobile:px-5 mobile:pb-14"
      >
        <div className="flex w-full items-end justify-between gap-6 mobile:flex-col mobile:items-start">
          <div className="flex items-start gap-5">
            <div className="flex h-12 w-12 flex-none items-start bg-[#1a3530] rounded-tl-[24px] rounded-br-[24px] rounded-tr-[4px] rounded-bl-[4px]" />
            <div className="flex flex-col items-start gap-1">
              <h2 className="font-['Poppins'] text-[40px] font-[700] leading-[46px] text-[#1a3530] mobile:text-[30px] mobile:leading-[36px] mobile:tracking-normal">
                Packages
              </h2>
              <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#8a5e1e]">
                ፓኬጆችና ዋጋ
              </span>
            </div>
          </div>
          <span className="max-w-[400px] font-['Poppins'] text-[16px] font-[400] leading-[26px] text-[#3a4a45]">
            Monthly plans. Every detail can be adjusted when we talk.
          </span>
        </div>
        <div className="w-full items-start gap-5 grid grid-cols-3 mobile:grid-cols-1">
          <div className="flex flex-col items-start gap-6 self-stretch bg-[#1a3530] px-8 py-8 rounded-tl-[16px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <div className="flex flex-col items-start">
              <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] tracking-[0.25em] text-[#f3ede2]">
                STARTER
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#d9d1c0]">
                መሠረታዊ
              </span>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-['Poppins'] text-[40px] font-[700] leading-[44px] text-[#e3c38e]">
                20,000
              </span>
              <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#d9d1c0] pb-1">
                ብር / month
              </span>
            </div>
            <div className="flex w-full flex-col items-start">
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] border-b border-solid border-[#3B5C55] py-3">
                Content calendar
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] border-b border-solid border-[#3B5C55] py-3">
                5 graphic designs / month
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] border-b border-solid border-[#3B5C55] py-3">
                8 short videos / month
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] py-3">
                Basic brand look
              </span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-6 self-stretch bg-[#e3c38e] px-8 py-8 relative rounded-tl-[48px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <div className="flex w-full items-start justify-between">
              <div className="flex flex-col items-start">
                <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] tracking-[0.25em] text-[#1a3530]">
                  GROWTH
                </span>
                <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#1a3530]">
                  ዕድገት
                </span>
              </div>
              <span className="font-['Poppins'] text-[11px] font-[600] leading-[16.5px] tracking-[0.1em] text-[#e3c38e] rounded-full bg-[#1A3530] px-3 py-1">
                MOST POPULAR
              </span>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-['Poppins'] text-[40px] font-[700] leading-[44px] text-[#1a3530]">
                35,000
              </span>
              <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#1a3530] pb-1">
                ብር / month
              </span>
            </div>
            <div className="flex w-full flex-col items-start">
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] border-b border-solid border-[#C9A66C] py-3">
                Content calendar + strategy
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] border-b border-solid border-[#C9A66C] py-3">
                10 graphic designs / month
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] border-b border-solid border-[#C9A66C] py-3">
                12 short videos / month
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] py-3">
                Ad copy &amp; scripts
              </span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-6 self-stretch bg-[#1a3530] px-8 py-8 rounded-tl-[16px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1">
            <div className="flex flex-col items-start">
              <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] tracking-[0.25em] text-[#f3ede2]">
                PREMIUM
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[19.5px] text-[#d9d1c0]">
                ሙሉ
              </span>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-['Poppins'] text-[40px] font-[700] leading-[44px] text-[#e3c38e]">
                45,000
              </span>
              <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#d9d1c0] pb-1">
                ብር / month
              </span>
            </div>
            <div className="flex w-full flex-col items-start">
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] border-b border-solid border-[#3B5C55] py-3">
                Full content strategy
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] border-b border-solid border-[#3B5C55] py-3">
                10 graphic designs + 12 videos / month
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] border-b border-solid border-[#3B5C55] py-3">
                Website or QR menu
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] py-3">
                Monthly performance review
              </span>
            </div>
          </div>
        </div>
      </section>
      <footer
        id="contact"
        className="flex w-full flex-col items-center gap-8 overflow-hidden bg-[#1a3530] px-10 pt-24 pb-10 relative mobile:px-5 mobile:pt-16"
      >
        <img
          className="h-[560px] w-[560px] flex-none object-contain absolute -left-40 -top-24 opacity-10 mobile:hidden pointer-events-none will-change-transform"
          style={{
            transform: `rotate(${scrollY * -0.03}deg)`,
          }}
          src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/rlfukvvjiyppjjbxnwa7.png"
          alt=""
        />
        <img
          className="h-20 w-20 flex-none object-contain"
          src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/rlfukvvjiyppjjbxnwa7.png"
          alt="Grace Creative Studio emblem"
        />
        <div className="flex flex-col items-center gap-3">
          <h2 className="font-['Poppins'] text-[56px] font-[700] leading-[62px] text-[#f3ede2] text-center mobile:text-[36px] mobile:leading-[42px] mobile:tracking-normal">
            Let&#39;s make your brand move.
          </h2>
          <span className="font-['Poppins'] text-[18px] font-[500] leading-[27px] text-[#e3c38e]">
            ቀጠሮ ይያዙ — እንወያይ።
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="mailto:hello@gracecreative.studio"
            className="group flex items-center gap-3 rounded-[9999px] bg-[#e3c38e] px-7 py-4 transition-colors hover:bg-[#EDD3A6]"
          >
            <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#1a3530]">
              Book a free consultation
            </span>
            <span className="font-['Poppins'] text-[15px] font-[600] leading-[22.5px] text-[#1a3530] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
              ↘
            </span>
          </a>
          <a
            href="https://t.me/gracecreativestudio"
            target="_blank"
            rel="noreferrer"
            className="flex items-center rounded-[9999px] border border-solid border-[#e3c38e] px-7 py-4 transition-colors hover:bg-[#244A43]"
          >
            <span className="font-['Poppins'] text-[15px] font-[500] leading-[22.5px] text-[#f3ede2]">
              Message on Telegram
            </span>
          </a>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 pt-2">
          <span className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#d9d1c0]">
            ☎ +251 ·· ··· ····
          </span>
          <a
            href="mailto:hello@gracecreative.studio"
            className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#d9d1c0] hover:text-[#e3c38e]"
          >
            ✉ hello@gracecreative.studio
          </a>
          <span className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#d9d1c0]">
            @gracecreativestudio
          </span>
          <span className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#d9d1c0]">
            አዲስ አበባ · Addis Ababa
          </span>
        </div>
        <div className="flex h-2 w-full max-w-[1200px] flex-none items-start mt-12 bg-[repeating-linear-gradient(115deg,#E3C38E_0_2px,transparent_2px_6px)]" />
        <div className="flex w-full max-w-[1200px] items-center justify-between mobile:flex-col mobile:gap-2">
          <span className="font-['Poppins'] text-[12px] font-[600] leading-[18px] tracking-[0.3em] text-[#f3ede2]">
            GRACE CREATIVE STUDIO
          </span>
          <span className="font-['Poppins'] text-[12px] font-[400] leading-[18px] text-[#d9d1c0]">
            © 2026 · Creativity that moves brands.
          </span>
        </div>
      </footer>

      {scrollY > 500 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#e3c38e] text-[#1a3530] shadow-lg transition-transform duration-200 hover:scale-110 animate-modal-pop font-bold"
        >
          ↑
        </button>
      )}

      {reelOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setReelOpen(false)}
        >
          <div
            className="animate-modal-pop relative flex w-full max-w-[380px] max-h-[90vh] flex-col gap-3 rounded-3xl bg-[#1a3530] p-4 shadow-2xl border border-[#3b5c55]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-1">
              <span className="font-['Poppins'] text-[13px] font-[600] tracking-[0.2em] text-[#e3c38e]">
                GRACE STUDIO REEL
              </span>
              <button
                type="button"
                onClick={() => setReelOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#244a43] text-[#f3ede2] hover:bg-[#3b5c55]"
              >
                ✕
              </button>
            </div>
            <div className="w-full overflow-hidden rounded-2xl bg-black aspect-[9/16] max-h-[70vh]">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/nwsIDV9-cJc?autoplay=1"
                title="Grace Creative Studio Reel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <a
              href="https://youtube.com/shorts/nwsIDV9-cJc"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#e3c38e] py-2.5 font-['Poppins'] text-[13px] font-[600] text-[#1a3530] hover:bg-[#EDD3A6]"
            >
              <span>Open on YouTube</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default GraceCreativeStudio;
