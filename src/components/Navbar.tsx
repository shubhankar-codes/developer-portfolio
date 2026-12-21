"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { navigation } from "@/data/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktopNavigation = window.matchMedia("(min-width: 851px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    desktopNavigation.addEventListener("change", closeOnDesktop);

    return () => {
      desktopNavigation.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  // Close mobile navigation
  function closeMenu() {
    setIsOpen(false);
  }

  // Toggle mobile navigation
  function toggleMenu() {
    setIsOpen((previous) => !previous);
  }

  return (
    <header className="navbar">
      <nav
        className="navbar-inner container"
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) {
            closeMenu();
            toggleRef.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (
            isOpen &&
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            closeMenu();
          }
        }}
      >
        {/* Personal branding */}

        <a
          href="#home"
          className="brand"
          aria-label="Shubhankar Mishra homepage"
          onClick={closeMenu}
        >
          <span className="brand-logo">SM.</span>

          <span className="brand-name">
            shubhankar.dev
          </span>
        </a>

        {/* Desktop navigation */}

        <div className="desktop-navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop contact button */}

        <a
          href="#contact"
          className="nav-contact brutal-button"
        >
          Contact

          <ArrowUpRight
            size={18}
            aria-hidden="true"
          />
        </a>

        {/* Mobile menu toggle */}

        <button
          ref={toggleRef}
          type="button"
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-label={
            isOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? (
            <X size={26} aria-hidden="true" />
          ) : (
            <Menu size={26} aria-hidden="true" />
          )}
        </button>

        {/* Mobile navigation */}

        <div
          id="mobile-navigation"
          className="mobile-navigation"
          hidden={!isOpen}
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="brutal-button"
            onClick={closeMenu}
          >
            Contact

            <ArrowUpRight
              size={18}
              aria-hidden="true"
            />
          </a>
        </div>
      </nav>
    </header>
  );
}