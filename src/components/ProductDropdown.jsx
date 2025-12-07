import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

/**
 * ProductDropdown (vertical list + animations)
 * Props:
 *  - isScrolled (bool)         : header styling helper (optional)
 *  - mobileOpen (bool)         : optional controlled prop (Header can pass this)
 *  - setMobileOpen (function)  : optional controlled setter (Header can pass this)
 *
 * Desktop shows a vertical list of categories (single column).
 * Animations: dropdown fades + slides; items animate with a subtle stagger.
 */

const MENU = [
  { category: "Oil Expeller Machine", slug: "oil-expeller" },
  { category: "Filling Machine", slug: "filling-machine" },
  { category: "Labelling Machine", slug: "labelling-machine" },
  { category: "Capping Machine", slug: "capping-machine" },
];

export default function ProductDropdown({
  isScrolled = false,
  hasBackground = false,
  mobileOpen: controlledMobileOpen,
  setMobileOpen: controlledSetMobileOpen,
}) {
  const [open, setOpen] = useState(false); // desktop dropdown
  const [internalMobileOpen, setInternalMobileOpen] = useState(false); // fallback mobile
  const [isMobile, setIsMobile] = useState(false);
  const rootRef = useRef(null);
  const navigate = useNavigate();

  // controlled vs internal mobile state
  const mobileOpen = typeof controlledMobileOpen === "boolean" ? controlledMobileOpen : internalMobileOpen;
  const setMobileOpen = typeof controlledSetMobileOpen === "function" ? controlledSetMobileOpen : setInternalMobileOpen;

  // detect mobile (< md)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // click outside closes desktop dropdown
  useEffect(() => {
    const onDoc = (e) => {
      if (!isMobile && rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [isMobile]);

  // Escape closes both
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setMobileOpen]);

  const goToCategoryPage = (slug) => {
    setOpen(false);
    setMobileOpen(false);
    // Use setTimeout to ensure state closes before navigation
    setTimeout(() => {
      navigate(`/product/${slug}`);
    }, 0);
  };

  // Trigger button component
  const TriggerButton = () => (
    <button
      onMouseEnter={() => !isMobile && setOpen(true)}
      onClick={() => {
        if (isMobile) {
          setMobileOpen((s) => !s);
        } else {
          // On desktop, navigate to /product instead of just toggling dropdown
          navigate("/product");
        }
      }}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
        isScrolled || hasBackground ? "text-[#393939] hover:text-[#F37A1F]" : "text-white hover:text-[#F37A1F]"
      }`}
      aria-haspopup="true"
      aria-expanded={isMobile ? mobileOpen : open}
      aria-controls="product-dropdown"
      type="button"
    >
      Product
    </button>
  );

  /* Desktop dropdown: single-column vertical list with animation */
  const DesktopDropdown = () =>
    !isMobile ? (
      <div
        id="product-dropdown"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className={`absolute left-0 mt-2 w-56 z-[100] transition-all duration-300 ease-out ${
          open ? "opacity-100 translate-y-0 scale-100 pointer-events-auto" : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
        }`}
        aria-label="Product categories"
      >
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="p-2">
            <div className="text-sm font-semibold px-3 py-2 border-b text-gray-700">Categories</div>

            <div className="flex flex-col divide-y">
              {MENU.map((cat, idx) => {
                // stagger effect using inline style for transitionDelay
                const delay = `${idx * 60}ms`;
                return (
                  <button
                    key={cat.slug}
                    onClick={() => goToCategoryPage(cat.slug)}
                    onMouseDown={(e) => {
                      // Prevent any default behavior that might interfere
                      e.preventDefault();
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 transition transform-gpu"
                    role="menuitem"
                    type="button"
                    style={{
                      transitionProperty: "opacity, transform, background-color",
                      transitionDuration: "300ms",
                      transitionTimingFunction: "cubic-bezier(.2,.9,.3,1)",
                      transitionDelay: open ? delay : "0ms",
                      opacity: open ? 1 : 0,
                      transform: open ? "translateY(0) scale(1)" : "translateY(-6px) scale(.98)",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm text-gray-800">{cat.category}</span>
                      <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    ) : null;

  /* Mobile slide-over panel */
  const MobilePanel = () =>
    isMobile && mobileOpen ? (
      <div className="fixed inset-0 z-[100] bg-black/40" role="dialog" aria-modal="true" aria-label="Product categories">
        <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="text-lg font-bold">Products</div>
            <div>
              <button
                onClick={() => {
                  setMobileOpen(false);
                }}
                className="px-3 py-2 rounded-md border"
                type="button"
              >
                Close
              </button>
            </div>
          </div>

          <div className="p-4 overflow-auto">
            <div className="space-y-3">
              {MENU.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => goToCategoryPage(cat.slug)}
                  className="w-full text-left px-4 py-3 rounded-md hover:bg-gray-50 transition-colors flex items-center justify-between"
                  type="button"
                >
                  <div>
                    <div className="font-medium">{cat.category}</div>
                    <div className="text-xs text-gray-500">View products & details</div>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>

            <div className="mt-6 border-t pt-4">
              <button
                onClick={() => {
                  navigate("/product");
                  setMobileOpen(false);
                }}
                className="w-full px-4 py-3 rounded bg-[#F37A1F] text-white font-semibold"
                type="button"
              >
                View All Products
              </button>
              <button
                onClick={() => {
                  navigate("/contact");
                  setMobileOpen(false);
                }}
                className="w-full mt-3 px-4 py-3 rounded border"
                type="button"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </div>
    ) : null;

  return (
    <div 
      className="relative" 
      ref={rootRef}
      onMouseEnter={() => !isMobile && setOpen(true)}
      onMouseLeave={() => !isMobile && setOpen(false)}
    >
      <TriggerButton />
      <DesktopDropdown />
      <MobilePanel />
    </div>
  );
}