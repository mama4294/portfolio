import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { links } from "../data/projects";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const NAV = [
  { label: "Projects", hash: "#projects" },
  { label: "Skills", hash: "#skills" },
  { label: "About", hash: "#about" },
  { label: "Contact", hash: "#contact" },
];

// Scroll to the hash target after navigation, or to the top for new pages.
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

export function Layout() {
  useScrollOnNavigate();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);

  return (
    <header className="sticky top-0 z-40 border-b border-pipe/50 bg-paper/95 backdrop-blur-sm">
      <div className="container-page flex h-(--header-h) items-center justify-between">
        <Link to="/" className="wdth-expanded text-[0.95rem] font-bold tracking-tight">
          Matthew Malone
        </Link>

        <nav aria-label="Main" className="hidden sm:block">
          <ul className="flex gap-1">
            {NAV.map((item) => (
              <li key={item.hash}>
                <Link
                  to={{ pathname: "/", hash: item.hash }}
                  className="rounded-sm px-3 py-2 text-[0.95rem] text-steel transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main"
        hidden={!open}
        className="border-t border-pipe/50 sm:hidden"
      >
        <ul className="container-page py-2">
          {NAV.map((item) => (
            <li key={item.hash}>
              <Link to={{ pathname: "/", hash: item.hash }} className="block py-3 text-lg">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-pipe/50">
      <div className="container-page flex flex-col gap-4 py-8 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Matthew Malone</p>
        <ul className="flex gap-5">
          <li>
            <a href={links.github} className="inline-flex items-center gap-2 hover:text-ink">
              <GitHubIcon className="size-4" /> GitHub
            </a>
          </li>
          <li>
            <a href={links.linkedin} className="inline-flex items-center gap-2 hover:text-ink">
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
