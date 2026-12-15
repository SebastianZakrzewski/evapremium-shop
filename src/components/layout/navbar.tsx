"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { CartModalWrapper } from "@/features/shopping-cart/components";
import { useCart } from "@/features/shopping-cart/hooks/useCart";
import SearchDropdown from "../search-dropdown";
import { NavbarLogo } from "./NavbarLogo";
import { initialHeaderScroll, nextHeaderScroll } from "./headerScroll";
import { ThemeToggle } from "@/features/theme";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { itemCount } = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const onConfigurator = pathname === "/konfigurator";

  const handleGalleryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    router.push("/galeria");
    setOpen(false); // Zamknij menu mobilne jeśli otwarte
  };

  // Nasłuchuj na scroll. On the configurator the header is an overlay: its
  // height stays reserved, and hide/show is only a transform.
  useEffect(() => {
    const root = document.documentElement
    const navHeight = () =>
      (document.querySelector("nav") as HTMLElement | null)?.offsetHeight ?? 64
    const applyChrome = (headerHidden: boolean) => {
      if (!onConfigurator) {
        root.style.setProperty("--configurator-header-offset", "0px")
        root.style.setProperty("--configurator-header-shift", "0px")
        return
      }
      const height = navHeight()
      root.style.setProperty("--configurator-header-offset", `${height}px`)
      root.style.setProperty("--configurator-header-shift", headerHidden ? `${height}px` : "0px")
    }

    applyChrome(false)
    setHidden(false)

    let scrollState = initialHeaderScroll(window.scrollY)
    let frame = 0
    const read = () => {
      frame = 0
      setScrolled(window.scrollY > 20)
      const desktopConfigurator =
        onConfigurator && window.matchMedia("(min-width: 1024px)").matches
      if (!onConfigurator || open || desktopConfigurator) {
        if (scrollState.hidden) {
          scrollState = { ...initialHeaderScroll(window.scrollY), hidden: false }
          applyChrome(false)
          setHidden(false)
        }
        return
      }
      const maxY = Math.max(0, root.scrollHeight - window.innerHeight)
      const next = nextHeaderScroll(scrollState, window.scrollY, maxY, navHeight())
      const changed = next.hidden !== scrollState.hidden
      scrollState = next
      if (!changed) return
      applyChrome(next.hidden)
      setHidden(next.hidden)
    }
    const handleScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(read)
    }
    const handleResize = () => {
      applyChrome(scrollState.hidden)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleResize)
    handleScroll()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [onConfigurator, open]);

  // Zamknij menu hamburger przy przejściu na desktop (lg+)
  useEffect(() => {
    const handleResize = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) {
        setOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Nasłuchuj na event otwierania modala koszyka
  useEffect(() => {
    const handleOpenCartModal = () => {
      setIsCartOpen(true);
    };

    window.addEventListener('openCartModal', handleOpenCartModal);
    return () => window.removeEventListener('openCartModal', handleOpenCartModal);
  }, []);

  // Wysyłaj eventy o zmianie stanu koszyka
  useEffect(() => {
    const event = new CustomEvent('cartModalStateChange', {
      detail: { isOpen: isCartOpen }
    });
    window.dispatchEvent(event);
  }, [isCartOpen]);


  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-transform duration-[220ms] ease-out motion-reduce:transition-none ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled 
            ? "bg-shop border-b border-neutral-200 shadow-lg"
            : "bg-shop border-b border-neutral-200"
        }`}
      >
        <div className="absolute bottom-0 left-0 w-full h-px bg-neutral-200"></div>

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between overflow-x-hidden px-4 sm:px-6 md:h-20 lg:grid lg:h-24 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-4 lg:px-8">
          {/* Logo — animacja power-on po akceptacji cookies */}
          <NavbarLogo />
          
          {/* Desktop Links - Centered in the free space between logo and actions */}
          <div className="hidden min-w-0 lg:flex items-center justify-center gap-3 xl:gap-6">
            <Link href="/dywaniki" className="text-neutral-950 hover:text-red-600 transition-colors font-medium text-sm xl:text-base py-1 whitespace-nowrap" title="Dywaniki Samochodowe EVA Premium">Dywaniki Samochodowe</Link>
            <Link href="/akcesoria" className="text-neutral-950 hover:text-red-600 transition-colors font-medium text-sm xl:text-base py-1 whitespace-nowrap" title="Akcesoria Samochodowe - Kompletna Oferta">Akcesoria</Link>
            <Link href="/galeria" onClick={handleGalleryClick} className="text-neutral-950 hover:text-red-600 transition-colors font-medium text-sm xl:text-base py-1 whitespace-nowrap" title="Galeria Produktów EVA Premium">Galeria</Link>
            <Link href="/o-nas" className="text-neutral-950 hover:text-red-600 transition-colors font-medium text-sm xl:text-base py-1 whitespace-nowrap" title="O Firmie EvaPremium">O Nas</Link>
            <Link href="/kontakt" className="text-neutral-950 hover:text-red-600 transition-colors font-medium text-sm xl:text-base py-1 whitespace-nowrap" title="Kontakt - EvaPremium">Kontakt</Link>
          </div>
          
          {/* Desktop Cart Icon and Contact */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-5 z-10 shrink-0">
            <a href="tel:+48793993430" className="hidden xl:inline text-neutral-800 hover:text-neutral-950 transition-colors font-medium text-sm tracking-wide hover:scale-105 transform duration-200 whitespace-nowrap">
              +48 793 993 430
            </a>
            <Link
              href="/kontakt"
              className="text-neutral-800 hover:text-neutral-950 transition-colors font-medium text-sm tracking-wide whitespace-nowrap"
              aria-label="Pytania? Przejdź do kontaktu"
              title="Pytania? Skontaktuj się z nami"
            >
              Pytania?
            </Link>
            <div className="flex items-center gap-2 xl:gap-3">
              <ThemeToggle />
              <SearchDropdown />
              <button 
                onClick={() => setIsCartOpen(true)}
                className="text-neutral-950 hover:text-red-600 transition-colors p-2 relative group rounded-full border border-neutral-200 hover:bg-neutral-100"
                aria-label="Koszyk"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {/* Cart Badge */}
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg group-hover:bg-red-500 transition-colors ring-2 ring-white">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
          
          {/* Mobile / tablet Cart Icon and Hamburger */}
          <div className="lg:hidden flex items-center gap-1.5 z-10 shrink-0">
            <ThemeToggle />
            <SearchDropdown />
            <button 
              onClick={() => setIsCartOpen(true)}
              className="text-neutral-950 hover:text-red-600 transition-colors p-2 relative group"
              aria-label="Koszyk"
            >
              <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {/* Cart Badge */}
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center shadow-lg ring-1 ring-white">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              className="flex flex-col justify-center items-center w-10 h-10 text-neutral-950 rounded-lg border border-neutral-200"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span className={`block h-0.5 w-5 bg-neutral-950 transition-all duration-300 ${open ? "rotate-45 translate-y-1.5" : ""}`}></span>
              <span className={`block h-0.5 w-5 bg-neutral-950 my-1 transition-all duration-300 ${open ? "opacity-0 translate-x-2" : ""}`}></span>
              <span className={`block h-0.5 w-5 bg-neutral-950 transition-all duration-300 ${open ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
            </button>
          </div>
        </div>
        
        {/* Mobile / tablet Menu */}
        <div className={`shop-canvas fixed left-0 top-16 z-[40] w-full overflow-hidden border-b border-neutral-200 bg-shop pb-safe shadow-xl transition-all duration-300 ease-in-out md:top-20 lg:hidden ${open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="flex flex-col gap-4 py-8 px-6">
            <Link href="/dywaniki" className="text-neutral-950 hover:text-red-600 text-lg font-medium transition-colors" onClick={() => setOpen(false)}>
              Dywaniki Samochodowe
            </Link>
            <div className="h-px w-full bg-neutral-200"></div>
            <Link href="/akcesoria" className="text-neutral-950 hover:text-red-600 text-lg font-medium transition-colors" onClick={() => setOpen(false)}>
              Akcesoria
            </Link>
            <div className="h-px w-full bg-neutral-200"></div>
            <Link href="/galeria" onClick={handleGalleryClick} className="text-neutral-950 hover:text-red-600 text-lg font-medium transition-colors">
              Galeria
            </Link>
            <div className="h-px w-full bg-neutral-200"></div>
            <Link href="/o-nas" className="text-neutral-950 hover:text-red-600 text-lg font-medium transition-colors" onClick={() => setOpen(false)}>
              O Nas
            </Link>
            <div className="h-px w-full bg-neutral-200"></div>
            <Link href="/kontakt" className="text-neutral-950 hover:text-red-600 text-lg font-medium transition-colors" onClick={() => setOpen(false)}>
              Kontakt
            </Link>
            
            <div className="mt-6 space-y-3 border-t border-neutral-200 pt-6">
              <a href="tel:+48793993430" className="flex items-center justify-center gap-3 rounded-xl border border-neutral-300 bg-white p-4 text-lg font-bold text-neutral-950" onClick={() => setOpen(false)}>
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                +48 793 993 430
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Cart Modal */}
      <CartModalWrapper 
        isOpen={isCartOpen} 
        onClose={() => {
          setIsCartOpen(false);
          // Wysyłaj event o zamknięciu koszyka
          window.dispatchEvent(new CustomEvent('closeCartModal'));
        }} 
      />
    </>
  );
}
