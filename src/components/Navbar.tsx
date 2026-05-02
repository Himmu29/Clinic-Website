"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Doctors", href: "/doctors" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <HeartPulse className="h-8 w-8 text-sky-600" />
            <span className="font-bold text-2xl text-slate-900 tracking-tight">
              CarePlus <span className="text-sky-600">Clinic</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "font-medium transition-colors hover:text-sky-600",
                      isActive ? "text-sky-600" : "text-slate-600"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
            <Link href="/book" className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-sm hover:shadow-md">
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-sky-600 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 shadow-lg absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "block px-3 py-3 text-base font-medium rounded-md transition-colors hover:text-sky-600 hover:bg-slate-50",
                    isActive ? "text-sky-600 bg-slate-50" : "text-slate-700"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 px-3">
              <Link href="/book" className="block w-full text-center bg-sky-600 hover:bg-sky-700 text-white px-4 py-3 rounded-full font-medium transition-colors shadow-sm">
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
