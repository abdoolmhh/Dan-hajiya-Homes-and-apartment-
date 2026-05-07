
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faMapPin } from '@fortawesome/free-solid-svg-icons';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/shared/Logo';

const navLinks = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About Us' },
  { href: '/construction', label: 'Construction' },
  { href: '/abuja-map-explorer', label: 'Smart Parcel Map' },
  { href: '/#services', label: 'Services' },
  { href: '/#properties', label: 'Our Estates' },
  { href: '/#contact', label: 'Contact Us' },
];

export default function LandingHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-orange-400/80 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="container mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center">
          <Logo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-700 transition-colors hover:text-primary flex items-center gap-1.5"
            >
              {link.label === 'Smart Parcel Map' && <FontAwesomeIcon icon={faMapPin} className="h-3.5 w-3.5 text-primary group-hover:text-primary/80" />}
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-3">
          <Link href="/login">
            <Button 
              variant="outline" 
              size="sm" 
              className="border-primary text-primary hover:bg-primary/10"
            >
              Client Portal
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            className="text-gray-700 hover:bg-gray-100"
          >
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 z-40 bg-white shadow-lg border-t border-gray-100">
          <nav className="flex flex-col items-center space-y-4 p-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-base font-medium text-gray-700 transition-colors hover:text-primary"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/login" className="w-full">
              <Button 
                variant="outline" 
                className="w-full border-primary text-primary hover:bg-primary/10" 
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Client Portal
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
