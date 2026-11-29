"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { navigation } from "@/data/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <nav
        className="navbar-inner container"
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setIsOpen(false);
          }
        }}
      >
        {/* Personal Logo */}

        <a
          href="#home"
          className="brand"
          aria-label="Go to homepage"
          onClick={() => setIsOpen(false)}
        >
          <span className="brand-logo">SM.</span>

          <span className="brand-name">
            shubhankar.dev
          </span>
        </a>

        {/* Desktop Navigation */}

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

        {/* Contact Button */}

        <a
          href="#contact"
          className="nav-contact brutal-button"
        >
          Contact
          <ArrowUpRight size={18} />
        </a>

        {/* Mobile Menu Button */}

        <button
          type="button"
          className="mobile-toggle"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={
            isOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Mobile Navigation */}

        <div
          id="mobile-navigation"
          className="mobile-navigation"
          hidden={!isOpen}
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="brutal-button"
            onClick={() => setIsOpen(false)}
          >
            Contact
            <ArrowUpRight size={18} />
          </a>
        </div>
      </nav>
    </header>
  );
}