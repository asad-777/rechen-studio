'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { List, X, ArrowUpRight, PhoneCall, VideoCamera } from '@phosphor-icons/react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    ...(pathname !== '/' ? [{ name: 'Home', href: '/' }] : []),
    { name: 'What We Do', href: '/services' },
    { name: 'Who We Help', href: '/#niches' },
    { name: 'Success Stories', href: '/contact-us' },
    { name: 'Careers', href: '/about' },
  ];

  const handleNavClick = (e, href) => {
    if (href.includes('#')) {
      const [targetPath, hash] = href.split('#');
      const isCurrentPage = pathname === (targetPath || '/') || (pathname === '/' && targetPath === '');
      if (isCurrentPage && hash) {
        e.preventDefault();
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.pushState(null, '', `#${hash}`);
        }
      }
    }
  };

  const handleLogoClick = (e) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.pushState(null, '', '/');
    }
  };

  const handleMobileNavClick = (e, href) => {
    setMobileMenuOpen(false);
    if (href.includes('#')) {
      const [targetPath, hash] = href.split('#');
      const isCurrentPage = pathname === (targetPath || '/') || (pathname === '/' && targetPath === '');
      if (isCurrentPage && hash) {
        e.preventDefault();
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.history.pushState(null, '', `#${hash}`);
          }
        }, 150);
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-base-a/90 backdrop-blur-xl border-b border-base-c shadow-lg py-3.5'
            : 'bg-base-a/60 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border-b border-base-c/40 lg:border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          
          {/* Logo */}
          <Link href="/" onClick={handleLogoClick} className="cursor-target flex items-center gap-3 shrink-0 group">
            <Image
              src="/image.png"
              alt="Araa Soft Logo"
              width={160}
              height={50}
              className="w-auto h-11 md:h-13 object-contain group-hover:opacity-90 transition-opacity"
              priority
            />
            <span className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-text-content">
              Araa Soft
            </span>
          </Link>

          {/* Simple Desktop Nav Links (No dropdowns) */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-8  px-4 rounded-xl">
            {navLinks.map((link, index) => {
              const isActive = pathname === link.href;
              return (
                <React.Fragment key={link.name}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`cursor-target font-mono hover:scale-[1.2] hover:text-primary-a text-sm font-semibold duration-200 ${
                      isActive
                        ? 'text-primary-color'
                        : 'text-text-content hover:text-primary-color'
                    }`}
                  >
                    {link.name}
                  </Link>
                  {index < navLinks.length - 1 
                  // && (
                  //   <span className="text-white/60 text-2xl select-none" aria-hidden="true">•</span>
                  // )
                  }
                </React.Fragment>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center shrink-0">
            <div className='border-2 border-primary-a group rounded-full p-1 hover:scale-105 transition-all duration-300  cursor-pointer'>
            <Link href="/contact-us">
              <button className="cursor-target px-4 py-1.5 font-mono text-xs sm:text-sm  bg-primary-a text-black rounded-full backdrop-blur-2xl  font-bold uppercase tracking-wider flex items-center gap-2 ">
                <span className="flex items-center gap-1.5 text-black">
                  <PhoneCall weight="fill" className="w-4 h-4 text-black" />
                  <span className="opacity-50 font-mono text-xs text-black">/</span>
                  <VideoCamera weight="fill" className="w-4 h-4 text-black" />
                </span>
                <span>Get In Touch</span>
              </button>
            </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="cursor-target p-2 rounded-xl text-text-content cursor-pointer"
              aria-label="Open navigation menu"
            >
              <List weight="bold" className="w-12 h-8" />
            </button>
          </div>
        </div>
      </header>

      {/* Clean Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-100 bg-base-a flex flex-col p-6 transition-all duration-300 ease-in-out ${
          mobileMenuOpen
            ? 'opacity-100 translate-x-0 pointer-events-auto visible'
            : 'opacity-0 translate-x-full pointer-events-none invisible'
        }`}
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between pb-5  shrink-0">
          <Link
            href="/"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleLogoClick(e);
            }}
            className="flex items-center gap-3"
          >
            <Image
              src="/image.png"
              alt="Araa Soft Logo"
              width={140}
              height={45}
              className="w-auto h-9 object-contain"
              priority
            />
            <span className="font-heading text-3xl font-bold tracking-tight text-text-content">
              Araa Soft
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 text-text-content border outline outline-white rounded-full hover:rotate-180 duration-300 cursor-pointer"
            aria-label="Close menu"
          >
            <X weight="bold" className="w-8 h-8 rounded-full" />
          </button>
        </div>

        {/* Mobile Nav Links */}
        <nav className="flex flex-col justify-center space-y-4 py-8 flex-1 overflow-y-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={(e) => handleMobileNavClick(e, link.href)}
              className="group font-heading text-3xl font-bold text-text-content hover:text-primary-color transition-colors flex items-center justify-between py-3.5 border-b border-base-c/40"
            >
              <span>{link.name}</span>
              <ArrowUpRight weight="bold" className="w-8 h-8 group-hover:text-primarry" />
            </Link>
          ))}
        </nav>

        {/* Mobile CTA */}
        <div className="pt-4 border-t border-base-c shrink-0">
          <Link href="/contact-us" onClick={() => setMobileMenuOpen(false)}>
            <button className="w-full py-3.5 bg-primary-color hover:bg-primary-color/90 text-black font-mono text-sm font-bold uppercase tracking-wider rounded-full shadow-lg flex items-center justify-center gap-2.5 cursor-pointer transition-transform hover:scale-[1.02]">
              <span className="flex items-center gap-1.5 text-black">
                <PhoneCall weight="fill" className="w-4 h-4" />
                <span className="opacity-50 font-mono text-xs">/</span>
                <VideoCamera weight="fill" className="w-4 h-4" />
              </span>
              <span>Get In Touch</span>
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
