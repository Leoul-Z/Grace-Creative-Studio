"use client";

import { useEffect, useState } from "react";

const GRAPHIC_DESIGNS = [
  {
    title: "Trust Market",
    subtitle: "Sneakers ad",
    src: "https://res.cloudinary.com/subframe/image/upload/v1796287028/uploads/47355/sodvn2n5k7uuv9whjovi.jpg",
  },
  {
    title: "Trust Market",
    subtitle: "Watch · Best Seller ad",
    src: "https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/isibfkphgsjmjf6jvyhd.jpg",
  },
  {
    title: "Trust Market",
    subtitle: "Business card · Brand identity",
    src: "https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/exoguneii6t8fdcyx1ub.jpg",
  },
  {
    title: "Tsi Epoxy",
    subtitle: "Social media post",
    src: "https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/zhfii9jakfue944zhx79.jpg",
  },
  {
    title: "Educational Thumbnail",
    subtitle: "Amharic typography",
    src: "https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/q1eajzbbjdogtze9b7ef.jpg",
  },
  {
    title: "Amharic Poster",
    subtitle: "Typography-led poster",
    src: "https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/x4ifyhkwlrn1tymvbkeq.jpg",
  },
];

function GraceCreativeStudio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [selectedDesignIndex, setSelectedDesignIndex] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [introState, setIntroState] = useState(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return "done";
    }
    return "loading";
  });

  const smoothScrollTo = (e, href) => {
    if (!href?.startsWith("#")) return;
    e.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    setMobileMenuOpen(false);

    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const targetY = target.getBoundingClientRect().top + window.scrollY - 16;

    if (prefersReduced) {
      window.scrollTo(0, targetY);
      return;
    }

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
      }
    };

    requestAnimationFrame(step);
  };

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
        setSelectedDesignIndex(null);
      } else if (selectedDesignIndex !== null) {
        if (e.key === "ArrowRight") {
          setSelectedDesignIndex((i) => (i + 1) % GRAPHIC_DESIGNS.length);
        } else if (e.key === "ArrowLeft") {
          setSelectedDesignIndex(
            (i) => (i - 1 + GRAPHIC_DESIGNS.length) % GRAPHIC_DESIGNS.length
          );
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDesignIndex]);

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
              <span className="font-['Poppins'] text-[9px] font-[600] leading-[14px] tracking-[0.35em] text-[#7a521a]">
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
                className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#1a3530] transition-colors hover:text-[#7a521a]"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => smoothScrollTo(e, "#contact")}
              className="group flex items-center gap-2 rounded-[9999px] bg-[#1a3530] px-5 py-3 transition-colors hover:bg-[#244a43] mobile:px-4 mobile:py-2.5"
            >
              <span className="whitespace-nowrap font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#f3ede2] mobile:text-[13px] mobile:leading-[19.5px] mobile:tracking-normal">
                Book a free call
              </span>
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#e3c38e] transition-transform duration-200 group-hover:translate-x-0.5 mobile:hidden">
                →
              </span>
            </a>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`hidden mobile:flex h-10 w-10 flex-col items-center justify-center gap-[4px] rounded-full bg-[#1a3530] transition-all duration-300 hover:bg-[#244a43] active:scale-90 ${
                mobileMenuOpen ? "ring-2 ring-[#e3c38e]/50" : ""
              }`}
            >
              <span
                className={`h-[2px] w-4 rounded-full bg-[#e3c38e] transition-all duration-300 ease-out ${
                  mobileMenuOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-4 rounded-full bg-[#e3c38e] transition-all duration-200 ease-out ${
                  mobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                }`}
              />
              <span
                className={`h-[2px] w-4 rounded-full bg-[#e3c38e] transition-all duration-300 ease-out ${
                  mobileMenuOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
        <div
          className={`hidden mobile:grid transition-[grid-template-rows,opacity,transform,margin] duration-300 ease-out ${
            mobileMenuOpen
              ? "grid-rows-[1fr] opacity-100 mt-4 translate-y-0"
              : "grid-rows-[0fr] opacity-0 mt-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden">
            <nav
              aria-hidden={!mobileMenuOpen}
              className="flex flex-col gap-1 rounded-tl-[28px] rounded-br-[28px] rounded-tr-[12px] rounded-bl-[12px] border border-solid border-[#3b5c55] bg-[#1a3530] p-5 shadow-xl"
            >
              {[
                ["01", "Services", "#services"],
                ["02", "Work", "#work"],
                ["03", "Process", "#process"],
                ["04", "Team", "#team"],
                ["05", "Pricing", "#pricing"],
              ].map(([num, label, href], idx) => (
                <a
                  key={label}
                  href={href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={(e) => smoothScrollTo(e, href)}
                  style={{
                    transitionDelay: mobileMenuOpen ? `${idx * 45}ms` : "0ms",
                  }}
                  className={`group flex items-center justify-between border-b border-solid border-[#2c4e47] py-3 last:border-none transition-all duration-300 ease-out ${
                    mobileMenuOpen
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-3"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-['Poppins'] text-[11px] font-[600] tracking-[0.15em] text-[#e3c38e]">
                      {num}
                    </span>
                    <span className="font-['Poppins'] text-[16px] font-[600] text-[#f3ede2] transition-colors group-hover:text-[#e3c38e]">
                      {label}
                    </span>
                  </div>
                  <span className="font-['Poppins'] text-[14px] text-[#e3c38e] transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <section className="flex w-full max-w-[1280px] gap-5 px-10 pb-5 items-stretch mobile:flex-col mobile:px-5">
        <div className="flex grow shrink-0 basis-0 items-center gap-10 self-stretch overflow-hidden bg-[#1a3530] px-14 py-14 relative rounded-tl-[72px] rounded-br-[72px] rounded-tr-[20px] rounded-bl-[20px] mobile:basis-auto mobile:w-full mobile:flex-col mobile:items-start mobile:gap-8 mobile:px-6 mobile:pt-10 mobile:pb-8 mobile:rounded-tl-[40px] mobile:rounded-br-[40px] mobile:rounded-tr-[16px] mobile:rounded-bl-[16px]">
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-10 relative mobile:gap-8 mobile:basis-auto mobile:w-full">
            <div className="flex flex-col items-start gap-6">
              <span className="animate-hero-1 font-['Poppins'] text-[13px] font-[600] leading-[20px] tracking-[0.3em] text-[#e3c38e] mobile:text-[11px] mobile:leading-[16.5px] mobile:tracking-[0.18em]">
                CREATIVE STUDIO · ADDIS ABABA
              </span>
              <h1 className="animate-hero-2 max-w-[640px] font-['Poppins'] text-[64px] font-[700] leading-[68px] tracking-[-0.02em] text-[#f3ede2] mobile:text-[40px] mobile:leading-[44px]">
                Creativity that moves brands.
              </h1>
              <span className="animate-hero-3 max-w-[540px] font-['Poppins'] text-[18px] font-[400] leading-[30px] text-[#d9d1c0] mobile:text-[16px] mobile:leading-[26px] mobile:tracking-normal">
                One team for your videos, designs, website and copy, so your
                brand looks and sounds the same everywhere customers find you.
              </span>
            </div>
            <div className="animate-hero-4 flex flex-wrap items-center gap-3 mobile:w-full mobile:flex-none mobile:flex-col mobile:flex-nowrap mobile:items-stretch">
              <a
                href="#contact"
                onClick={(e) => smoothScrollTo(e, "#contact")}
                className="group flex items-center gap-3 rounded-[9999px] bg-[#e3c38e] px-6 py-4 transition-colors hover:bg-[#edd3a6] mobile:w-full mobile:flex-none mobile:justify-center"
              >
                <span className="font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530]">
                  Book a free call
                </span>
                <span className="font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530] transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </a>
              <a
                href="#work"
                onClick={(e) => smoothScrollTo(e, "#work")}
                className="flex items-center rounded-[9999px] border border-solid border-[#e3c38e] px-6 py-4 transition-colors hover:bg-[#244a43] mobile:w-full mobile:flex-none mobile:justify-center"
              >
                <span className="font-['Poppins'] text-[15px] font-[500] leading-[22px] text-[#f3ede2]">
                  See our work
                </span>
              </a>
            </div>
            <div className="animate-hero-4 flex w-full flex-wrap items-center gap-2 border-t border-solid border-[#3b5c55] pt-6">
              {[
                "Marketing & video",
                "Branding",
                "Websites",
                "Restaurant QR menus",
              ].map((tag) => (
                <span
                  key={tag}
                  className="font-['Poppins'] text-[13px] font-[500] leading-[18px] text-[#d9d1c0] rounded-full border border-solid border-[#3b5c55] px-3 py-1.5 transition-colors hover:border-[#e3c38e] hover:text-[#f3ede2] mobile:text-[12px] mobile:leading-[18px] mobile:tracking-normal"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="animate-hero-2 flex w-[400px] flex-none flex-col items-center justify-center gap-8 self-stretch relative mobile:hidden">
            <div className="flex h-2 w-32 flex-none items-start absolute top-0 right-0 bg-[repeating-linear-gradient(115deg,#e3c38e_0_2px,transparent_2px_6px)] opacity-60" />
            <div className="animate-emblem-glow flex h-[300px] w-[300px] flex-none items-center justify-center rounded-[9999px] border border-solid border-[#3b5c55] bg-[#203f39] transition-transform duration-300 hover:scale-[1.04]">
              <img
                className="animate-emblem-float h-[200px] w-[200px] flex-none object-contain"
                src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/rlfukvvjiyppjjbxnwa7.png"
                alt="Grace Creative Studio emblem"
              />
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="font-['Poppins'] text-[28px] font-[700] leading-[32px] tracking-[0.35em] text-[#f3ede2]">
                GRACE
              </span>
              <span className="font-['Poppins'] text-[11px] font-[600] leading-[16px] tracking-[0.45em] text-[#e3c38e]">
                CREATIVE STUDIO
              </span>
            </div>
            <div className="flex h-2 w-32 flex-none items-start absolute bottom-0 left-0 bg-[repeating-linear-gradient(115deg,#e3c38e_0_2px,transparent_2px_6px)] opacity-60" />
          </div>
        </div>
      </section>

      <section
        id="services"
        className="flex w-full max-w-[1280px] flex-col items-start gap-8 px-10 py-20 mobile:px-5 mobile:py-14"
      >
        <div className="flex w-full items-end justify-between gap-6 mobile:flex-col mobile:items-start">
          <div className="flex flex-col items-start gap-1">
            <h2 className="font-['Poppins'] text-[40px] font-[700] leading-[46px] text-[#1a3530] mobile:text-[30px] mobile:leading-[36px] mobile:tracking-normal">
              What we do
            </h2>
            <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#7a521a]">
              የምንሰጣቸው አገልግሎቶች
            </span>
          </div>
          <span className="max-w-[400px] font-['Poppins'] text-[16px] font-[400] leading-[26px] text-[#3a4a45]">
            Four services, one team. Pick one, or let us run your whole brand
            presence.
          </span>
        </div>
        <div className="w-full items-start gap-5 grid grid-cols-4 mobile:grid-cols-1">
          <a
            href="#work-video"
            onClick={(e) => smoothScrollTo(e, "#work-video")}
            className="group flex flex-col items-start gap-4 self-stretch bg-[#f3ede2] px-7 py-7 rounded-tl-[16px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="font-['Poppins'] text-[20px] font-[700] leading-[26px] text-[#1a3530]">
              Digital Marketing &amp; Video
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[24px] text-[#3a4a45] grow">
              Social content strategy, short-form &amp; promo videos, Reels
              campaigns, monthly content calendar.
            </span>
            <span className="font-['Poppins'] text-[13px] font-[600] leading-[20px] text-[#7a521a] transition-transform duration-200 group-hover:translate-x-1">
              8 clients · see work →
            </span>
          </a>
          <a
            href="#work-graphics"
            onClick={(e) => smoothScrollTo(e, "#work-graphics")}
            className="group flex flex-col items-start gap-4 self-stretch bg-[#f3ede2] px-7 py-7 rounded-tl-[16px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="font-['Poppins'] text-[20px] font-[700] leading-[26px] text-[#1a3530]">
              Graphic Design &amp; Branding
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[24px] text-[#3a4a45] grow">
              Social graphics, posters &amp; ads, logo and brand identity, brand
              visual guidelines.
            </span>
            <span className="font-['Poppins'] text-[13px] font-[600] leading-[20px] text-[#7a521a] transition-transform duration-200 group-hover:translate-x-1">
              6 projects · see work →
            </span>
          </a>
          <a
            href="#work-websites"
            onClick={(e) => smoothScrollTo(e, "#work-websites")}
            className="group flex flex-col items-start gap-4 self-stretch bg-[#f3ede2] px-7 py-7 rounded-tl-[16px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="font-['Poppins'] text-[20px] font-[700] leading-[26px] text-[#1a3530]">
              Website Design &amp; Development
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[24px] text-[#3a4a45] grow">
              Business and corporate sites, responsive design, online shops,
              visual and content integration.
            </span>
            <span className="font-['Poppins'] text-[13px] font-[600] leading-[20px] text-[#7a521a] transition-transform duration-200 group-hover:translate-x-1">
              3 live sites · see work →
            </span>
          </a>
          <a
            href="https://cafe-chi-nine.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-start gap-4 self-stretch bg-[#f3ede2] px-7 py-7 rounded-tl-[16px] rounded-br-[48px] rounded-tr-[16px] rounded-bl-[16px] transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="font-['Poppins'] text-[20px] font-[700] leading-[26px] text-[#1a3530]">
              Restaurant Digital Menus
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[24px] text-[#3a4a45] grow">
              QR code menus and menu apps in your own brand colors. No
              reprinting when prices change.
            </span>
            <span className="font-['Poppins'] text-[13px] font-[600] leading-[20px] text-[#7a521a] transition-transform duration-200 group-hover:translate-x-1">
              See XLEO Cafe →
            </span>
          </a>
        </div>
      </section>

      <section
        id="work"
        className="flex w-full flex-col items-center bg-[#1a3530] py-20 mobile:py-14"
      >
        <div className="flex w-full max-w-[1280px] flex-col items-start gap-10 px-10 mobile:px-5">
          <div className="flex w-full items-end justify-between gap-6 mobile:flex-col mobile:items-start">
            <div className="flex flex-col items-start gap-1">
              <h2 className="font-['Poppins'] text-[40px] font-[700] leading-[46px] text-[#f3ede2] mobile:text-[30px] mobile:leading-[36px] mobile:tracking-normal">
                Selected work
              </h2>
              <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#e3c38e]">
                የሥራ ናሙናዎቻችን
              </span>
            </div>
            <div className="flex items-center gap-10 mobile:gap-6">
              <div className="flex flex-col items-start">
                <span className="font-['Poppins'] text-[32px] font-[700] leading-[36px] text-[#e3c38e]">
                  10
                </span>
                <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#d9d1c0]">
                  brands served
                </span>
              </div>
              <div className="flex flex-col items-start">
                <span className="font-['Poppins'] text-[32px] font-[700] leading-[36px] text-[#e3c38e]">
                  4
                </span>
                <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#d9d1c0]">
                  services
                </span>
              </div>
              <div className="flex flex-col items-start">
                <span className="font-['Poppins'] text-[32px] font-[700] leading-[36px] text-[#e3c38e]">
                  3
                </span>
                <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#d9d1c0]">
                  live websites
                </span>
              </div>
            </div>
          </div>

          <div
            id="work-websites"
            className="flex w-full flex-col items-start gap-6 border-t border-solid border-[#3b5c55] pt-6"
          >
            <div className="flex w-full items-end justify-between gap-4">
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
            </div>
            <div className="w-full items-start gap-5 grid grid-cols-3 mobile:grid-cols-1">
              <div className="group flex flex-col items-start gap-4">
                <a
                  href="https://trustmarket-com.netlify.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full overflow-hidden rounded-2xl"
                >
                  <img
                    className="w-full flex-none rounded-2xl aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
                    src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/jcghecpluy6pkenmecen.jpg"
                    alt="Trust Market website"
                  />
                </a>
                <div className="flex w-full items-start justify-between gap-3">
                  <div className="flex flex-col items-start">
                    <span className="font-['Poppins'] text-[18px] font-[700] leading-[27px] text-[#f3ede2]">
                      Trust Market
                    </span>
                    <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#d9d1c0]">
                      E-commerce · clothing, shoes &amp; watches
                    </span>
                  </div>
                  <a
                    href="https://trustmarket-com.netlify.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-['Poppins'] text-[12px] font-[600] leading-[18px] text-[#1a3530] rounded-full bg-[#e3c38e] px-3 py-1 transition-colors hover:bg-[#edd3a6]"
                  >
                    Visit site ↗
                  </a>
                </div>
              </div>
              <div className="group flex flex-col items-start gap-4">
                <a
                  href="https://hulu-rent-xqpm.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full overflow-hidden rounded-2xl"
                >
                  <img
                    className="w-full flex-none rounded-2xl aspect-video object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    src="https://res.cloudinary.com/subframe/image/upload/v1796288469/uploads/47355/wgwpkdvmq5g1yfnbg9q3.jpg"
                    alt="HuluRent website"
                  />
                </a>
                <div className="flex w-full items-start justify-between gap-3">
                  <div className="flex flex-col items-start">
                    <span className="font-['Poppins'] text-[18px] font-[700] leading-[27px] text-[#f3ede2]">
                      HuluRent
                    </span>
                    <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#d9d1c0]">
                      Rental marketplace · Addis Ababa
                    </span>
                  </div>
                  <a
                    href="https://hulu-rent-xqpm.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-['Poppins'] text-[12px] font-[600] leading-[18px] text-[#1a3530] rounded-full bg-[#e3c38e] px-3 py-1 transition-colors hover:bg-[#edd3a6]"
                  >
                    Visit site ↗
                  </a>
                </div>
              </div>
              <div className="group flex flex-col items-start gap-4">
                <a
                  href="https://cafe-chi-nine.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full overflow-hidden rounded-2xl"
                >
                  <img
                    className="w-full flex-none rounded-2xl aspect-video object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    src="/xleo-cafe.png"
                    alt="XLEO Cafe website"
                  />
                </a>
                <div className="flex w-full items-start justify-between gap-3">
                  <div className="flex flex-col items-start">
                    <span className="font-['Poppins'] text-[18px] font-[700] leading-[27px] text-[#f3ede2]">
                      XLEO Cafe
                    </span>
                    <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#d9d1c0]">
                      Café &amp; digital menu · Addis Ababa
                    </span>
                  </div>
                  <a
                    href="https://cafe-chi-nine.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-['Poppins'] text-[12px] font-[600] leading-[18px] text-[#1a3530] rounded-full bg-[#e3c38e] px-3 py-1 transition-colors hover:bg-[#edd3a6]"
                  >
                    Visit site ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div
            id="work-graphics"
            className="flex w-full flex-col items-start gap-6 border-t border-solid border-[#3b5c55] pt-6"
          >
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
            <div className="w-full items-start gap-5 grid grid-cols-[1fr_1fr_2fr] mobile:grid-cols-1">
              {GRAPHIC_DESIGNS.slice(0, 3).map((item, offset) => (
                <button
                  key={`${item.title}-${item.subtitle}`}
                  type="button"
                  onClick={() => setSelectedDesignIndex(offset)}
                  className="group flex w-full flex-col items-start gap-3 text-left cursor-pointer"
                >
                  <div className="flex h-[340px] w-full items-center justify-center overflow-hidden rounded-2xl border border-solid border-[#3b5c55] bg-[#203f39] p-3 transition-colors duration-300 group-hover:border-[#e3c38e] mobile:h-auto">
                    <img
                      className="h-full w-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.03] mobile:max-h-[420px]"
                      src={item.src}
                      alt={`${item.title} ${item.subtitle}`}
                    />
                  </div>
                  <div className="flex w-full items-center justify-between gap-2">
                    <div className="flex flex-col items-start">
                      <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] text-[#f3ede2] transition-colors group-hover:text-[#e3c38e]">
                        {item.title}
                      </span>
                      <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#d9d1c0]">
                        {item.subtitle}
                      </span>
                    </div>
                    <span className="font-['Poppins'] text-[12px] font-[600] text-[#e3c38e] opacity-0 transition-opacity duration-200 group-hover:opacity-100 mobile:opacity-100">
                      View ↗
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="w-full items-start gap-5 grid grid-cols-[1fr_2fr_1fr] mobile:grid-cols-1">
              {GRAPHIC_DESIGNS.slice(3, 6).map((item, offset) => (
                <button
                  key={`${item.title}-${item.subtitle}`}
                  type="button"
                  onClick={() => setSelectedDesignIndex(offset + 3)}
                  className="group flex w-full flex-col items-start gap-3 text-left cursor-pointer"
                >
                  <div className="flex h-[340px] w-full items-center justify-center overflow-hidden rounded-2xl border border-solid border-[#3b5c55] bg-[#203f39] p-3 transition-colors duration-300 group-hover:border-[#e3c38e] mobile:h-auto">
                    <img
                      className="h-full w-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.03] mobile:max-h-[420px]"
                      src={item.src}
                      alt={`${item.title} ${item.subtitle}`}
                    />
                  </div>
                  <div className="flex w-full items-center justify-between gap-2">
                    <div className="flex flex-col items-start">
                      <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] text-[#f3ede2] transition-colors group-hover:text-[#e3c38e]">
                        {item.title}
                      </span>
                      <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#d9d1c0]">
                        {item.subtitle}
                      </span>
                    </div>
                    <span className="font-['Poppins'] text-[12px] font-[600] text-[#e3c38e] opacity-0 transition-opacity duration-200 group-hover:opacity-100 mobile:opacity-100">
                      View ↗
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div
            id="work-video"
            className="flex w-full flex-col items-start gap-6 border-t border-solid border-[#3b5c55] pt-6"
          >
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
            <div className="w-full items-start gap-5 grid grid-cols-3 mobile:grid-cols-1">
              <div className="group flex min-h-[420px] flex-col items-start justify-end self-stretch overflow-hidden rounded-2xl px-7 py-7 relative">
                <img
                  className="w-full flex-none h-full absolute inset-0 object-cover transition-transform duration-700 group-hover:scale-105"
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
                    className="font-['Poppins'] text-[13px] font-[600] leading-[20px] text-[#1a3530] rounded-full bg-[#e3c38e] px-4 py-2 transition-colors hover:bg-[#edd3a6]"
                  >
                    ▶ Watch the reel
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-start gap-4 self-stretch rounded-2xl bg-[#244a43] px-7 py-7 transition-transform duration-300 hover:-translate-y-1">
                <span className="font-['Poppins'] text-[12px] font-[600] leading-[18px] tracking-[0.25em] text-[#e3c38e]">
                  AD SCRIPTS
                </span>
                <span className="font-['Poppins'] text-[22px] font-[700] leading-[28px] text-[#f3ede2]">
                  9 ad concepts for 4 brands
                </span>
                <div className="flex w-full flex-col items-start">
                  {[
                    ["Lalo Bakery Solutions", "3 ads"],
                    ["Beti Beauty Supply", "3 ads"],
                    ["Lalo Fixtec Ethiopia", "2 ads"],
                    ["Deluxe Properties", "1 ad"],
                  ].map(([name, meta], idx, arr) => (
                    <div
                      key={name}
                      className={`flex w-full items-center justify-between gap-3 py-3 ${
                        idx < arr.length - 1
                          ? "border-b border-solid border-[#3b5c55]"
                          : ""
                      }`}
                    >
                      <span className="font-['Poppins'] text-[14px] font-[600] leading-[22px] text-[#f3ede2]">
                        {name}
                      </span>
                      <span className="shrink-0 whitespace-nowrap text-right font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#e3c38e]">
                        {meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-start gap-4 self-stretch rounded-2xl bg-[#244a43] px-7 py-7 transition-transform duration-300 hover:-translate-y-1">
                <span className="font-['Poppins'] text-[12px] font-[600] leading-[18px] tracking-[0.25em] text-[#e3c38e]">
                  TIKTOK STRATEGY
                </span>
                <span className="font-['Poppins'] text-[22px] font-[700] leading-[28px] text-[#f3ede2]">
                  Content plans that bring bookings
                </span>
                <div className="flex w-full flex-col items-start">
                  {[
                    ["Abrsh Decor & Event", "@abrsh_decor"],
                    ["Kana Event & Planning", "Adama"],
                    ["Decor Content Marketing", "30-day funnel"],
                    ["Baltna Shop", "Growth"],
                  ].map(([name, meta], idx, arr) => (
                    <div
                      key={name}
                      className={`flex w-full items-center justify-between gap-3 py-3 ${
                        idx < arr.length - 1
                          ? "border-b border-solid border-[#3b5c55]"
                          : ""
                      }`}
                    >
                      <span className="font-['Poppins'] text-[14px] font-[600] leading-[22px] text-[#f3ede2]">
                        {name}
                      </span>
                      <span className="shrink-0 whitespace-nowrap text-right font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#e3c38e]">
                        {meta}
                      </span>
                    </div>
                  ))}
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
        <div className="flex flex-col items-start gap-1">
          <h2 className="font-['Poppins'] text-[40px] font-[700] leading-[46px] text-[#1a3530] mobile:text-[30px] mobile:leading-[36px] mobile:tracking-normal">
            How we work
          </h2>
          <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#7a521a]">
            የሥራ ሂደታችን
          </span>
        </div>
        <div className="w-full items-start gap-5 grid grid-cols-4 mobile:grid-cols-1">
          <div className="flex flex-col items-start gap-3 self-stretch border-t-2 border-solid border-[#1a3530] pt-5 transition-transform duration-300 hover:-translate-y-1">
            <span className="font-['Poppins'] text-[13px] font-[700] leading-[20px] tracking-[0.2em] text-[#7a521a]">
              STEP 01
            </span>
            <span className="font-['Poppins'] text-[18px] font-[700] leading-[24px] text-[#1a3530]">
              Discovery &amp; Consultation
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[23px] text-[#3a4a45]">
              We learn your goals, your customers and what success looks like.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 self-stretch border-t-2 border-solid border-[#1a3530] pt-5 transition-transform duration-300 hover:-translate-y-1">
            <span className="font-['Poppins'] text-[13px] font-[700] leading-[20px] tracking-[0.2em] text-[#7a521a]">
              STEP 02
            </span>
            <span className="font-['Poppins'] text-[18px] font-[700] leading-[24px] text-[#1a3530]">
              Research &amp; Analysis
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[23px] text-[#3a4a45]">
              Audience, competitors, market trends and where your brand stands
              today.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 self-stretch border-t-2 border-solid border-[#1a3530] pt-5 transition-transform duration-300 hover:-translate-y-1">
            <span className="font-['Poppins'] text-[13px] font-[700] leading-[20px] tracking-[0.2em] text-[#7a521a]">
              STEP 03
            </span>
            <span className="font-['Poppins'] text-[18px] font-[700] leading-[24px] text-[#1a3530]">
              Strategy &amp; Planning
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[23px] text-[#3a4a45]">
              Content ideas, creative direction and a monthly content calendar.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 self-stretch border-t-2 border-solid border-[#1a3530] pt-5 transition-transform duration-300 hover:-translate-y-1">
            <span className="font-['Poppins'] text-[13px] font-[700] leading-[20px] tracking-[0.2em] text-[#7a521a]">
              STEP 04
            </span>
            <span className="font-['Poppins'] text-[18px] font-[700] leading-[24px] text-[#1a3530]">
              Creative Production
            </span>
            <span className="font-['Poppins'] text-[14px] font-[400] leading-[23px] text-[#3a4a45]">
              We shoot, design and write everything we agreed on, then ship it.
            </span>
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-3 pt-4">
          <span className="font-['Poppins'] text-[13px] font-[600] leading-[20px] tracking-[0.2em] text-[#7a521a]">
            WE WORK WITH
          </span>
          {[
            "Restaurants & Cafés",
            "Cosmetics & Beauty Salons",
            "Fashion & Clothing",
            "Furniture & Decor",
            "Pharmacies & Clinics",
          ].map((industry) => (
            <span
              key={industry}
              className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#1a3530] rounded-full bg-[#f3ede2] px-4 py-2 transition-colors hover:bg-[#1a3530] hover:text-[#f3ede2]"
            >
              {industry}
            </span>
          ))}
        </div>
      </section>

      <section
        id="team"
        className="flex w-full max-w-[1280px] flex-col items-start gap-8 px-10 py-10 mobile:px-5"
      >
        <div className="flex flex-col items-start gap-1">
          <h2 className="font-['Poppins'] text-[40px] font-[700] leading-[46px] text-[#1a3530] mobile:text-[30px] mobile:leading-[36px] mobile:tracking-normal">
            The team
          </h2>
          <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#7a521a]">
            ቡድናችን
          </span>
        </div>
        <div className="w-full items-start gap-5 grid grid-cols-4 mobile:grid-cols-1">
          <div className="flex flex-col items-start gap-4 self-stretch rounded-2xl bg-[#f3ede2] px-6 py-6 transition-transform duration-300 hover:-translate-y-1">
            <span className="h-14 w-14 flex-none font-['Poppins'] text-[18px] font-[700] leading-[26px] text-[#e3c38e] flex items-center justify-center rounded-full bg-[#1a3530]">
              NW
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <span className="font-['Poppins'] text-[17px] font-[700] leading-[25px] text-[#1a3530]">
                Natnael Wasihun
              </span>
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#7a521a]">
                Graphic Designer
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#3a4a45]">
                Addis Ababa
              </span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-4 self-stretch rounded-2xl bg-[#f3ede2] px-6 py-6 transition-transform duration-300 hover:-translate-y-1">
            <span className="h-14 w-14 flex-none font-['Poppins'] text-[18px] font-[700] leading-[26px] text-[#e3c38e] flex items-center justify-center rounded-full bg-[#1a3530]">
              ET
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <span className="font-['Poppins'] text-[17px] font-[700] leading-[25px] text-[#1a3530]">
                Eyuel Teshome
              </span>
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#7a521a]">
                Social Media Marketer
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#3a4a45]">
                Adama · Mezigeb Digital
              </span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-4 self-stretch rounded-2xl bg-[#f3ede2] px-6 py-6 transition-transform duration-300 hover:-translate-y-1">
            <span className="h-14 w-14 flex-none font-['Poppins'] text-[18px] font-[700] leading-[26px] text-[#e3c38e] flex items-center justify-center rounded-full bg-[#1a3530]">
              MW
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <span className="font-['Poppins'] text-[17px] font-[700] leading-[25px] text-[#1a3530]">
                Muluberhan W/Gabriel
              </span>
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#7a521a]">
                Copywriter &amp; Concepts
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#3a4a45]">
                Advertising Strategist
              </span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-4 self-stretch rounded-2xl bg-[#f3ede2] px-6 py-6 transition-transform duration-300 hover:-translate-y-1">
            <span className="h-14 w-14 flex-none font-['Poppins'] text-[18px] font-[700] leading-[26px] text-[#e3c38e] flex items-center justify-center rounded-full bg-[#1a3530]">
              LZ
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <span className="font-['Poppins'] text-[17px] font-[700] leading-[25px] text-[#1a3530]">
                Leoul Zerihun
              </span>
              <span className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#7a521a]">
                Web Developer
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#3a4a45]">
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
          <div className="flex flex-col items-start gap-1">
            <h2 className="font-['Poppins'] text-[40px] font-[700] leading-[46px] text-[#1a3530] mobile:text-[30px] mobile:leading-[36px] mobile:tracking-normal">
              Packages
            </h2>
            <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#7a521a]">
              ፓኬጆችና ዋጋ
            </span>
          </div>
          <span className="max-w-[400px] font-['Poppins'] text-[16px] font-[400] leading-[26px] text-[#3a4a45]">
            Monthly plans. Every detail can be adjusted when we talk.
          </span>
        </div>
        <div className="w-full items-start gap-5 grid grid-cols-3 mobile:grid-cols-1">
          <div className="flex flex-col items-start gap-6 self-stretch rounded-2xl bg-[#f3ede2] px-8 py-8 transition-transform duration-300 hover:-translate-y-1">
            <div className="flex flex-col items-start">
              <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] tracking-[0.25em] text-[#1a3530]">
                STARTER
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#3a4a45]">
                For brands starting on social media
              </span>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-['Poppins'] text-[40px] font-[700] leading-[44px] text-[#1a3530]">
                20,000
              </span>
              <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#3a4a45] pb-1">
                ETB / month
              </span>
            </div>
            <div className="flex w-full flex-col items-start grow">
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] border-b border-solid border-[#d9d1c0] py-3">
                Content calendar
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] border-b border-solid border-[#d9d1c0] py-3">
                5 graphic designs / month
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] border-b border-solid border-[#d9d1c0] py-3">
                8 short videos / month
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] py-3">
                Basic brand look
              </span>
            </div>
            <a
              href="mailto:hello@gracecreative.studio?subject=Starter%20Package%20Inquiry"
              className="flex w-full items-center justify-center rounded-[9999px] border border-solid border-[#1a3530] px-6 py-3 transition-colors hover:bg-[#1a3530] group"
            >
              <span className="font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530] group-hover:text-[#f3ede2]">
                Choose Starter
              </span>
            </a>
          </div>
          <div className="flex flex-col items-start gap-6 self-stretch rounded-2xl bg-[#1a3530] px-8 py-8 transition-transform duration-300 hover:-translate-y-1">
            <div className="flex w-full items-start justify-between">
              <div className="flex flex-col items-start">
                <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] tracking-[0.25em] text-[#f3ede2]">
                  GROWTH
                </span>
                <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#d9d1c0]">
                  For brands ready to run ads
                </span>
              </div>
              <span className="font-['Poppins'] text-[11px] font-[700] leading-[16px] tracking-[0.1em] text-[#1a3530] rounded-full bg-[#e3c38e] px-3 py-1">
                MOST POPULAR
              </span>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-['Poppins'] text-[40px] font-[700] leading-[44px] text-[#e3c38e]">
                35,000
              </span>
              <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#d9d1c0] pb-1">
                ETB / month
              </span>
            </div>
            <div className="flex w-full flex-col items-start grow">
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] border-b border-solid border-[#3b5c55] py-3">
                Content calendar + strategy
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] border-b border-solid border-[#3b5c55] py-3">
                10 graphic designs / month
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] border-b border-solid border-[#3b5c55] py-3">
                12 short videos / month
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#f3ede2] py-3">
                Ad copy &amp; scripts
              </span>
            </div>
            <a
              href="mailto:hello@gracecreative.studio?subject=Growth%20Package%20Inquiry"
              className="flex w-full items-center justify-center rounded-[9999px] bg-[#e3c38e] px-6 py-3 transition-colors hover:bg-[#edd3a6]"
            >
              <span className="font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530]">
                Choose Growth
              </span>
            </a>
          </div>
          <div className="flex flex-col items-start gap-6 self-stretch rounded-2xl bg-[#f3ede2] px-8 py-8 transition-transform duration-300 hover:-translate-y-1">
            <div className="flex flex-col items-start">
              <span className="font-['Poppins'] text-[16px] font-[700] leading-[24px] tracking-[0.25em] text-[#1a3530]">
                PREMIUM
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#3a4a45]">
                Your whole brand, handled
              </span>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-['Poppins'] text-[40px] font-[700] leading-[44px] text-[#1a3530]">
                45,000
              </span>
              <span className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#3a4a45] pb-1">
                ETB / month
              </span>
            </div>
            <div className="flex w-full flex-col items-start grow">
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] border-b border-solid border-[#d9d1c0] py-3">
                Full content strategy
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] border-b border-solid border-[#d9d1c0] py-3">
                10 graphic designs + 12 videos / month
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] border-b border-solid border-[#d9d1c0] py-3">
                Website or QR menu
              </span>
              <span className="w-full font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] py-3">
                Monthly performance review
              </span>
            </div>
            <a
              href="mailto:hello@gracecreative.studio?subject=Premium%20Package%20Inquiry"
              className="flex w-full items-center justify-center rounded-[9999px] border border-solid border-[#1a3530] px-6 py-3 transition-colors hover:bg-[#1a3530] group"
            >
              <span className="font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530] group-hover:text-[#f3ede2]">
                Choose Premium
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="flex w-full flex-col items-center gap-8 overflow-hidden bg-[#1a3530] px-10 pt-24 pb-10 relative mobile:px-5 mobile:pt-16"
      >
        <img
          className="h-20 w-20 flex-none object-contain"
          src="https://res.cloudinary.com/subframe/image/upload/v1796287029/uploads/47355/rlfukvvjiyppjjbxnwa7.png"
          alt="Grace Creative Studio emblem"
        />
        <div className="flex flex-col items-center gap-3">
          <h2 className="font-['Poppins'] text-[56px] font-[700] leading-[62px] text-[#f3ede2] text-center mobile:text-[36px] mobile:leading-[42px] mobile:tracking-normal">
            Let&#39;s make your brand move.
          </h2>
          <span className="font-['Poppins'] text-[16px] font-[400] leading-[26px] text-[#d9d1c0] text-center">
            Tell us about your brand on a free call and we&#39;ll suggest the
            right package.
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="mailto:hello@gracecreative.studio"
            className="group flex items-center gap-3 rounded-[9999px] bg-[#e3c38e] px-7 py-4 transition-colors hover:bg-[#edd3a6]"
          >
            <span className="font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530]">
              Book a free consultation
            </span>
            <span className="font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530] transition-transform duration-200 group-hover:translate-x-0.5">
              →
            </span>
          </a>
          <a
            href="https://t.me/gracecreativestudio"
            target="_blank"
            rel="noreferrer"
            className="flex items-center rounded-[9999px] border border-solid border-[#e3c38e] px-7 py-4 transition-colors hover:bg-[#244a43]"
          >
            <span className="font-['Poppins'] text-[15px] font-[500] leading-[22px] text-[#f3ede2]">
              Message on Telegram
            </span>
          </a>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 pt-2 mobile:flex-col mobile:flex-nowrap mobile:gap-2">
          <a
            href="mailto:hello@gracecreative.studio"
            className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#d9d1c0] hover:text-[#e3c38e]"
          >
            hello@gracecreative.studio
          </a>
          <span className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#d9d1c0]">
            @gracecreativestudio
          </span>
          <span className="font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#d9d1c0]">
            Addis Ababa
          </span>
        </div>
        <div className="flex w-full max-w-[1200px] items-center justify-between border-t border-solid border-[#3b5c55] pt-6 mt-12 mobile:flex-col mobile:gap-2">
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

      {selectedDesignIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDesignIndex(null)}
        >
          <div
            className="animate-modal-pop relative flex w-full max-w-[900px] max-h-[90vh] flex-col gap-4 rounded-3xl bg-[#1a3530] p-5 shadow-2xl border border-[#3b5c55]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="font-['Poppins'] text-[16px] font-[700] text-[#f3ede2]">
                  {GRAPHIC_DESIGNS[selectedDesignIndex].title}
                </span>
                <span className="font-['Poppins'] text-[13px] text-[#e3c38e]">
                  {GRAPHIC_DESIGNS[selectedDesignIndex].subtitle}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous design"
                  onClick={() =>
                    setSelectedDesignIndex(
                      (i) => (i - 1 + GRAPHIC_DESIGNS.length) % GRAPHIC_DESIGNS.length
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#244a43] text-[#f3ede2] hover:bg-[#3b5c55]"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next design"
                  onClick={() =>
                    setSelectedDesignIndex((i) => (i + 1) % GRAPHIC_DESIGNS.length)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#244a43] text-[#f3ede2] hover:bg-[#3b5c55]"
                >
                  →
                </button>
                <button
                  type="button"
                  aria-label="Close design preview"
                  onClick={() => setSelectedDesignIndex(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e3c38e] text-[#1a3530] font-bold hover:bg-[#edd3a6]"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-2xl bg-[#132824] p-3">
              <img
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl"
                src={GRAPHIC_DESIGNS[selectedDesignIndex].src}
                alt={`${GRAPHIC_DESIGNS[selectedDesignIndex].title} ${GRAPHIC_DESIGNS[selectedDesignIndex].subtitle}`}
              />
            </div>
          </div>
        </div>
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
