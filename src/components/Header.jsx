import { NavLink, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductDropdown from "./ProductDropdown";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile main nav (hamburger)
  const location = useLocation(); // close menu on route change

  // Pages that need navbar background even when not scrolled
  const pagesNeedingBackground = ["/blog", "/product", "/about", "/contact"];
  const currentPageNeedsBackground = pagesNeedingBackground.some(path => location.pathname.startsWith(path));

  // --- scroll -> change header style
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // close menu when navigation changes
  useEffect(() => {
    setOpen(false);
  }, [location]);

  // close on Escape and close when resizing to desktop
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false); // md breakpoint
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const linkClasses = (isActive) => {
    const hasBackground = isScrolled || currentPageNeedsBackground;
    return `block px-3 py-2 rounded-md text-sm font-medium transition-all ${
      hasBackground
        ? isActive
          ? "text-[#F37A1F]"
          : "text-[#393939] hover:text-[#F37A1F]"
        : isActive
        ? "text-[#F37A1F]"
        : "text-white hover:text-[#F37A1F]"
    }`;
  };

  // control mobile panel state for ProductDropdown (lifted up so Header can toggle)
  const [productMobileOpen, setProductMobileOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b ${
        isScrolled || currentPageNeedsBackground
          ? "bg-white/90 backdrop-blur-md shadow-lg border-[#D0D0C4]/30"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="shrink-0">
            <Link
              to="/"
              className={`text-2xl font-bold tracking-wider transition-colors ${
                isScrolled || currentPageNeedsBackground ? "text-[#F37A1F]" : "text-white"
              }`}
            >
              Auger Machine
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex md:items-center md:gap-6">
            <NavLink to="/" className={({ isActive }) => linkClasses(isActive)}>
              Home
            </NavLink>

            {/* Product: uses the ProductDropdown component on desktop & mobile.
                We pass productMobileOpen/setProductMobileOpen so Header can toggle mobile panel. */}
            <div className="relative">
              <ProductDropdown
                isScrolled={isScrolled}
                hasBackground={currentPageNeedsBackground}
                mobileOpen={productMobileOpen}
                setMobileOpen={setProductMobileOpen}
              />
            </div>

            <NavLink to="/about" className={({ isActive }) => linkClasses(isActive)}>
              About
            </NavLink>
            <NavLink to="/blog" className={({ isActive }) => linkClasses(isActive)}>
              Blog
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => linkClasses(isActive)}>
              Contact
            </NavLink>
          </nav>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            {/* Product button on mobile: opens the ProductDropdown's mobile panel (not a direct link) */}
            <button
              onClick={() => setProductMobileOpen((s) => !s)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                isScrolled || currentPageNeedsBackground ? "text-[#393939] hover:text-[#F37A1F]" : "text-white hover:text-[#F37A1F]"
              }`}
              aria-expanded={productMobileOpen}
            >
              Product
            </button>

            {/* CTA (optional) */}
            <Link
              to="/contact"
              className={`hidden sm:inline-block mr-3 text-sm font-semibold px-3 py-1 rounded-md transition ${
                isScrolled || currentPageNeedsBackground ? "bg-[#F37A1F]/10 text-[#F37A1F] border border-[#F37A1F]/10" : "bg-white/90 text-[#111827]"
              }`}
            >
              Contact
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setOpen((s) => !s)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className={`relative z-50 inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                isScrolled ? "text-[#111827] focus:ring-[#F37A1F]/40" : "text-white focus:ring-white/40"
              }`}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              {/* Animated hamburger */}
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  className={`transition-all duration-300 ${open ? "opacity-0" : "opacity-100"}`}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
                <path
                  className={`transition-all duration-300 ${open ? "opacity-100 rotate-0" : "opacity-0"}`}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 6l12 12M6 18L18 6"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel (main nav) */}
      <div
        className={`md:hidden transform-gpu transition-all duration-300 origin-top ${
          open ? "max-h-screen opacity-100 scale-y-100" : "max-h-0 opacity-0 scale-y-95 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div className={`px-4 pt-2 pb-6 ${isScrolled ? "bg-white/95" : "bg-white/95"}`}>
          <nav className="space-y-1">
            <NavLink to="/" onClick={() => setOpen(false)} className={({ isActive }) => linkClasses(isActive)}>
              Home
            </NavLink>

            {/* Product: we keep a link here too (if user wants direct link) but main mobile UX is the slide-over triggered above */}
            <NavLink to="/productpage" onClick={() => setOpen(false)} className={({ isActive }) => linkClasses(isActive)}>
              Product
            </NavLink>

            <NavLink to="/about" onClick={() => setOpen(false)} className={({ isActive }) => linkClasses(isActive)}>
              About
            </NavLink>

            <NavLink to="/blog" onClick={() => setOpen(false)} className={({ isActive }) => linkClasses(isActive)}>
              Blog
            </NavLink>

            <NavLink to="/contact" onClick={() => setOpen(false)} className={({ isActive }) => linkClasses(isActive)}>
              Contact
            </NavLink>
          </nav>

          {/* optional extra actions */}
          <div className="mt-4 border-t pt-4">
            <Link to="/contact" onClick={() => setOpen(false)} className="block w-full text-center px-4 py-2 rounded-md font-semibold bg-[#F37A1F] text-white">
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
