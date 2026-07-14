"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/current-engagement", label: "Experience" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="siteHeader">
      <div className="container headerInner">
        <Link
          href="/"
          className="siteBrand"
          aria-label="Coastonia Technology Services home"
          onClick={() => setOpen(false)}
        >
	 <div className="siteBrandLogoWrap">
          <Image
            src="/images/Coastonia_Logo.png"
            alt="Coastonia Technology Services"
            width={380}
            height={120}
            className="siteBrandLogo"
            priority
          />
	  </div>
        </Link>

        <nav className="desktopNavigation" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}

          <Link href="/contact" className="navContactButton">
            Start a Conversation
          </Link>
        </nav>

        <button
          type="button"
          className="mobileMenuButton"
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
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact"
              className="navContactButton"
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
