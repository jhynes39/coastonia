"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
	{ href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/current-engagement", label: "Experience" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="siteHeader">
      <div className="container headerInner">
        <Link
          href="/"
          className="siteBrand"
          aria-label="Coastonia Technology Services home"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/Coastonia_Logo_Header_Fixed.png"
            alt="Coastonia Technology Services"
            className="siteBrandLogo"
          />
        </Link>

        <nav className="desktopNavigation" aria-label="Primary navigation">
          {links.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`navLink${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            href="/contact"
            className={`navContactButton${
              isActive("/contact") ? " active" : ""
            }`}
            aria-current={isActive("/contact") ? "page" : undefined}
          >
            Start a Conversation
          </Link>
        </nav>

        <button
          type="button"
          className={`mobileMenuButton${open ? " open" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          className="mobileNavigation"
          aria-label="Mobile navigation"
        >
          <div className="container mobileNavigationInner">
            {links.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`mobileNavLink${active ? " active" : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              className={`navContactButton${
                isActive("/contact") ? " active" : ""
              }`}
              aria-current={isActive("/contact") ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              Start a Conversation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
