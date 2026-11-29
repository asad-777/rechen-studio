'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { List, X, ArrowUpRight, PhoneCall, VideoCamera } from '@phosphor-icons/react';
import { useSmoothHashScroll } from '../../lib/useSmoothHashScroll';

// ---------------------------------------------------------------------------
// TEMPORARY navigation structure.
// Pages/routes are being restructured — these are placeholders so the bar can
// be judged with real content. Replace hrefs once the new routes exist.
// ---------------------------------------------------------------------------
const NAV_GROUPS = [
  {
    id: 'pages',
    label: 'Pages',
    links: [
      { name: 'Who We Help', href: '/#niches' },
      { name: 'What We Do', href: '/services' },
      { name: 'Success Stories', href: '/#results' },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    hideOnMobile: true,
    links: [
      { name: 'AI360 Bundle', href: '/services/ai360' },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    links: [{ name: 'Contact Us', href: '/contact-us' }],
  },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { handleHashClick, scrollToTop } = useSmoothHashScroll();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll while the mobile drawer is open.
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

  // Escape closes the drawer.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  // Mobile: services group is desktop-only.
  const mobileLinks = [
    ...(pathname !== '/' ? [{ name: 'Home', href: '/' }] : []),
    ...NAV_GROUPS.filter((group) => !group.hideOnMobile).flatMap(
      (group) => group.links
    ),
  ];

  const isActive = (link) =>
    !link.href.includes('#') && pathname === link.href.split('#')[0];

  const handleLogoClick = (e) => {
    if (pathname === '/') {
      e.preventDefault();
      scrollToTop();
    }
  };

  const handleMobileNavClick = (e, href) => {
    setMobileMenuOpen(false);
    handleHashClick(e, href, { delay: 200 });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full border-b transition-colors duration-300 ease-out ${
          isScrolled
            ? 'h-16 border-base-c bg-base-a/90 shadow-lg backdrop-blur-xl md:h-[4.4rem]'
            : 'h-20 border-transparent bg-base-a/60 backdrop-blur-md md:bg-transparent md:backdrop-blur-none'
        }`}
      >
        {/* px-5 = 20px: logo sits 20px from the left edge, CTA 20px from the right. */}
        <div className="grid h-full w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6 px-5">
          {/* Left: logo + wordmark */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className="cursor-target group flex shrink-0 items-center gap-2.5"
          >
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

          {/* Middle: links */}
          <nav
            aria-label="Primary"
            className="hidden min-w-0 items-center justify-center gap-7 lg:flex"
          >
            {NAV_GROUPS.flatMap((group) => group.links).map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => handleHashClick(e, link.href)}
                aria-current={isActive(link) ? 'page' : undefined}
                className={`relative whitespace-nowrap px-1 py-2 font-mono text-[13px] font-semibold tracking-tight transition-colors duration-200 after:absolute after:inset-x-1 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary-color after:transition-transform after:duration-200 hover:text-primary-color hover:after:scale-x-100 focus-visible:text-primary-color focus-visible:outline-none ${
                  isActive(link)
                    ? 'text-primary-color after:scale-x-100'
                    : 'text-text-content/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right: CTA */}
          <div className="hidden shrink-0 justify-end lg:flex">
            <Link
              href="/contact-us"
              className="cursor-target group inline-flex rounded-full border-2 border-primary-color p-1 transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-color focus-visible:ring-offset-2 focus-visible:ring-offset-base-a"
            >
              <span className="flex items-center gap-2 rounded-full bg-primary-color px-4 py-1.5 font-mono text-[14.3px] font-extrabold uppercase tracking-wider text-black">
                <span className="flex items-center gap-1.5">
                  <PhoneCall weight="fill" className="h-4 w-4 text-black" />
                  <span className="font-mono text-xs text-black opacity-50">/</span>
                  <VideoCamera weight="fill" className="h-4 w-4 text-black" />
                </span>
                <span>Get In Touch</span>
              </span>
            </Link>
          </div>

          {/* Mobile trigger */}
          <div className="flex items-center justify-end lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="cursor-target rounded-xl p-2 text-text-content"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <List weight="bold" className="h-8 w-12" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-nav-drawer"
        className={`fixed inset-0 z-[100] flex flex-col bg-base-a p-6 transition-all duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen
            ? 'visible translate-x-0 opacity-100'
            : 'invisible translate-x-full opacity-0'
        }`}
      >
        <div className="flex shrink-0 items-center justify-between pb-5">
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
              className="h-9 w-auto object-contain"
              priority
            />
            <span className="font-heading text-3xl font-bold tracking-tight text-text-content">
              Araa Soft
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="cursor-pointer rounded-full border border-text-content/40 p-2 text-text-content duration-300 hover:rotate-180 hover:border-primary-color hover:text-primary-color"
            aria-label="Close menu"
          >
            <X weight="bold" className="h-8 w-8" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center space-y-4 overflow-y-auto py-8">
          {mobileLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={(e) => handleMobileNavClick(e, link.href)}
              className="group flex items-center justify-between border-b border-base-c/40 py-3.5 font-heading text-3xl font-bold text-text-content transition-colors hover:text-primary-color"
            >
              <span>{link.name}</span>
              <ArrowUpRight
                weight="bold"
                className="h-8 w-8 transition-colors group-hover:text-primary-color"
              />
            </Link>
          ))}
        </nav>

        <div className="shrink-0 border-t border-base-c pt-4">
          <Link
            href="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-primary-color py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-black shadow-lg transition-transform hover:scale-[1.02] hover:bg-primary-color/90"
          >
            <span className="flex items-center gap-1.5">
              <PhoneCall weight="fill" className="h-4 w-4" />
              <span className="font-mono text-xs opacity-50">/</span>
              <VideoCamera weight="fill" className="h-4 w-4" />
            </span>
            <span>Get In Touch</span>
          </Link>
        </div>
      </div>
    </>
  );
}
