'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [workDropdownOpen, setWorkDropdownOpen] = useState(false);
  const aboutDropdownRef = useRef<HTMLDivElement>(null);
  const workDropdownRef = useRef<HTMLDivElement>(null);
  
  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (aboutDropdownRef.current && !aboutDropdownRef.current.contains(event.target as Node)) {
        setAboutDropdownOpen(false);
      }
      if (workDropdownRef.current && !workDropdownRef.current.contains(event.target as Node)) {
        setWorkDropdownOpen(false);
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <img 
                src="/logo.webp" 
                alt="zktechno logo" 
                className="w-8 h-8 object-contain"
              />
              <span className="text-xl font-bold text-gray-900">techno</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {/* About Dropdown */}
            <div className="relative" ref={aboutDropdownRef}>
              <button 
                onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                className="flex items-center text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              >
                About
                <ChevronDown className={`ml-1 w-4 h-4 transition-transform ${aboutDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {aboutDropdownOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-10 border border-gray-200">
                  <Link 
                    href="/about" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    onClick={() => setAboutDropdownOpen(false)}
                  >
                    About Us
                  </Link>
                  <Link 
                    href="/team" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    onClick={() => setAboutDropdownOpen(false)}
                  >
                    Our Team
                  </Link>
                  <Link 
                    href="/testimonials" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    onClick={() => setAboutDropdownOpen(false)}
                  >
                    Testimonials
                  </Link>
                </div>
              )}
            </div>
            
            {/* Services */}
            <Link href="/services" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200">
              Services
            </Link>
            
            {/* Work Dropdown */}
            <div className="relative" ref={workDropdownRef}>
              <button 
                onClick={() => setWorkDropdownOpen(!workDropdownOpen)}
                className="flex items-center text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              >
                Our Work
                <ChevronDown className={`ml-1 w-4 h-4 transition-transform ${workDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {workDropdownOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-10 border border-gray-200">
                  <Link 
                    href="/portfolio" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    onClick={() => setWorkDropdownOpen(false)}
                  >
                    Portfolio
                  </Link>
                  <Link 
                    href="/progress" 
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    onClick={() => setWorkDropdownOpen(false)}
                  >
                    Progress Tracker
                  </Link>
                </div>
              )}
            </div>
            
            {/* Pricing */}
            <Link href="/pricing" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200">
              Pricing
            </Link>
            
            {/* Client Portal telah dihapus */}
            
            {/* FAQ */}
            <Link href="/faq" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200">
              FAQ
            </Link>
            
            {/* Contact */}
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200">
              Contact
            </Link>
            
            {/* Hire Now */}
            <Link href="/hire" className="bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105">
              Hire Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-all duration-200"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg">
            {/* About Section */}
            <div className="border-b border-gray-100 pb-2 mb-2">
              <div className="text-gray-500 text-xs uppercase font-semibold px-3 mb-1">About Us</div>
              <Link
                href="/about"
                className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/team"
                className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Team
              </Link>
              <Link
                href="/testimonials"
                className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Testimonials
              </Link>
            </div>
            
            {/* Services */}
            <Link
              href="/services"
              className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            
            {/* Work Section */}
            <div className="border-b border-gray-100 pb-2 mb-2 mt-2">
              <div className="text-gray-500 text-xs uppercase font-semibold px-3 mb-1">Our Work</div>
              <Link
                href="/portfolio"
                className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Portfolio
              </Link>
              <Link
                href="/progress"
                className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Progress Tracker
              </Link>
            </div>
            
            {/* Other Links */}
            <Link
              href="/pricing"
              className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>
            {/* Client Portal telah dihapus */}
            <Link
              href="/faq"
              className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/hire"
              className="bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200 mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Hire Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;