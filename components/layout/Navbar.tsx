"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show navbar when scrolled down from top
      if (currentScrollY > 50) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Check initial scroll position
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const linkClass = (path: string) =>
    `px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
      pathname === path
        ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transform scale-105"
        : "text-gray-700 hover:bg-yellow-100 hover:text-green-700 hover:scale-105"
    }`;

  const mobileLinkClass = (path: string) =>
    `block px-6 py-4 rounded-xl font-semibold transition-all duration-300 text-lg ${
      pathname === path
        ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg"
        : "text-gray-700 hover:bg-yellow-100 hover:text-green-700"
    }`;

  return (
    <>
      <nav className={`bg-white/95 backdrop-blur-md shadow-xl fixed top-0 left-0 w-full z-50 border-b-4 border-yellow-400 transition-all duration-500 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}>
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          
          {/* Logo */}
          <Link href="/" className="group">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="bg-gradient-to-br from-yellow-400 to-green-500 p-1.5 md:p-2 rounded-xl shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                <span className="text-xl md:text-2xl">🍌</span>
              </div>
              <h1 className="font-bold text-lg md:text-2xl bg-gradient-to-r from-green-600 to-yellow-600 bg-clip-text text-transparent">
                CemilinSite
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            <Link href="/" className={linkClass("/")}>
              Home
            </Link>
            <Link href="/menu" className={linkClass("/menu")}>
              Menu
            </Link>
            <Link href="/admin" className={linkClass("/admin")}>
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden bg-gradient-to-r from-yellow-400 to-green-400 p-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`block h-0.5 bg-gray-800 rounded transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}></span>
              <span className={`block h-0.5 bg-gray-800 rounded transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}></span>
              <span className={`block h-0.5 bg-gray-800 rounded transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-4 py-4 bg-gradient-to-br from-yellow-50 to-green-50 border-t-2 border-yellow-200 space-y-2">
            <Link href="/" className={mobileLinkClass("/")}>
              Home
            </Link>
            <Link href="/menu" className={mobileLinkClass("/menu")}>
              Menu
            </Link>
            <Link href="/admin" className={mobileLinkClass("/admin")}>
              Admin
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/30 z-40 md:hidden backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
}