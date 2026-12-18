import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav, type NavItem } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

function isActive(pathname: string, href: string) {
  const path = href.split("#")[0].split("?")[0];
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

function Dropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        to={item.href}
        className={`inline-flex items-center gap-1 text-sm font-medium transition ${
          isActive(pathname, item.href) ? "text-teal" : "text-white/90 hover:text-teal"
        }`}
        onClick={() => setOpen(false)}
      >
        {item.label}
        <ChevronDown className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} />
      </Link>
      {open && item.children ? (
        <div className="nav-panel absolute left-0 top-full z-50 min-w-[280px] rounded-xl border border-white/10 bg-navy-soft p-3">
          <ul className="space-y-1">
            {item.children.map((child) => (
              <li key={child.href}>
                <Link
                  to={child.href}
                  className="block rounded-lg px-3 py-2 text-sm text-white/85 hover:bg-white/5 hover:text-teal"
                  onClick={() => setOpen(false)}
                >
                  {child.label}
                </Link>
                {child.children ? (
                  <ul className="ml-3 mt-1 space-y-1 border-l border-white/10 pl-3">
                    {child.children.map((nested) => (
                      <li key={nested.href}>
                        <Link
                          to={nested.href}
                          className="block rounded-md px-2 py-1.5 text-xs text-white/70 hover:text-teal"
                          onClick={() => setOpen(false)}
                        >
                          {nested.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function MobileNav({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-navy/95 backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <span className="font-display text-lg font-bold text-white">Menu</span>
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="rounded-full border border-white/20 p-2 text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="max-h-[calc(100vh-72px)] overflow-y-auto px-5 py-6">
        <ol className="space-y-5">
          {mainNav.map((item, index) => (
            <li key={item.href}>
              <Link
                to={item.href}
                onClick={onClose}
                className={`block font-display text-2xl font-semibold ${
                  isActive(pathname, item.href) ? "text-teal" : "text-white"
                }`}
              >
                <span className="mr-2 text-sm text-teal">{index + 1}.</span>
                {item.label}
              </Link>
              {item.children ? (
                <ul className="mt-3 space-y-2 border-l border-white/15 pl-4">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        to={child.href}
                        onClick={onClose}
                        className="block text-sm text-white/75 hover:text-teal"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-white/10 transition ${
          scrolled ? "bg-navy/90 backdrop-blur-md" : "bg-navy/80 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 lg:gap-6 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <img
              src="/logo-mark.jpg"
              alt="Sturdy Alliance Consultant logo"
              className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-white/10 md:h-14 md:w-14"
            />
            <div className="min-w-0">
              <div className="truncate font-display text-lg font-bold tracking-[0.04em] text-white md:text-xl">
                STURDY ALLIANCE
              </div>
              <div className="mt-0.5 truncate text-[10px] font-semibold tracking-[0.08em] text-teal uppercase sm:tracking-[0.16em] md:text-[11px]">
                {siteConfig.tagline}
              </div>
            </div>
          </Link>

          <button
            type="button"
            className="shrink-0 rounded-full border border-white/20 p-2 text-white lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          <nav className="hidden lg:block">
            <ol className="grid grid-cols-3 gap-x-10 gap-y-3">
              {mainNav.map((item, index) => (
                <li key={item.href} className="flex items-center gap-2">
                  <span className="text-xs text-teal">{index + 1}.</span>
                  {item.children ? (
                    <Dropdown item={item} pathname={pathname} />
                  ) : (
                    <Link
                      to={item.href}
                      className={`text-sm font-medium transition ${
                        isActive(pathname, item.href)
                          ? "text-teal"
                          : "text-white/90 hover:text-teal"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </>
  );
}
