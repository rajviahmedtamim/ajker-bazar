"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-4">
        {/* Logo / Brand */}
        <Link href="/" className="text-2xl font-semibold text-green-600">
          Ajker-Bazar
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex space-x-4">
          <Link href="/" className="text-gray-700 hover:text-green-600">
            Home
          </Link>
          <Link
            href="/companies"
            className="text-gray-700 hover:text-green-600"
          >
            Companies
          </Link>
          <Link href="/contact" className="text-gray-700 hover:text-green-600">
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-700 focus:outline-none"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Links */}
      {isOpen && (
        <nav className="md:hidden bg-gray-50 shadow-md">
          <div className="container mx-auto px-4 py-2 space-y-2">
            <Link
              href="/"
              className="block text-gray-700 hover:text-green-600"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/companies"
              className="block text-gray-700 hover:text-green-600"
              onClick={() => setIsOpen(false)}
            >
              Companies
            </Link>
            <Link
              href="/contact"
              className="block text-gray-700 hover:text-green-600"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
