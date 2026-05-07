
'use client';

import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faTwitter, faInstagram, faLinkedinIn, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPhone, faEnvelope, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { Logo } from '@/components/shared/Logo';

const quickLinks = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About Us' },
  { href: '/construction', label: 'Construction Services' },
  { href: '/#services', label: 'Services' },
  { href: '/#properties', label: 'Our Estates' },
  { href: '/login', label: 'Client Portal' },
  { href: '/#contact', label: 'Contact Us' },
];

const socialLinks = [
  { href: '#', icon: faFacebookF, label: 'Facebook' },
  { href: '#', icon: faTwitter, label: 'Twitter' },
  { href: '#', icon: faInstagram, label: 'Instagram' },
  { href: '#', icon: faLinkedinIn, label: 'LinkedIn' },
];

export default function LandingFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Logo & About */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <Logo variant="white" size="md" />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Danhajiya Home and Apartment LTD is dedicated to building modern, high-quality living spaces and providing exceptional real estate services in Abuja and beyond.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="mt-1 h-4 w-4 text-primary" />
                <span>Suite B12, ABC Plaza, Wuse II, Abuja, Nigeria</span>
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faEnvelope} className="h-4 w-4 text-primary" />
                <a href="mailto:info@danhajiyahomes.com" className="hover:text-primary">info@danhajiyahomes.com</a>
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faPhone} className="h-4 w-4 text-primary" />
                <a href="tel:+2348012345678" className="hover:text-primary">+234 801 234 5678</a>
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faWhatsapp} className="h-4 w-4 text-primary" />
                <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Chat on WhatsApp</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  <FontAwesomeIcon icon={social.icon} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Danhajiya Home and Apartment LTD. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
