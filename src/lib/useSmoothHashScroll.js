'use client';

import { useCallback } from 'react';
import { usePathname } from 'next/navigation';

const SCROLL_OPTIONS = { behavior: 'smooth', block: 'start' };

/**
 * Shared smooth-scroll behaviour for in-page anchors.
 *
 * Replaces the three near-identical copies that existed in:
 *   - components/layout/Navbar.jsx  (desktop nav)
 *   - components/layout/Navbar.jsx  (mobile drawer)
 *   - components/layout/Footer.jsx  (footer link grid)
 *
 * Only handles anchors that point at the *current* page. Everything else
 * falls through to <Link> so normal navigation still happens.
 */
export function useSmoothHashScroll() {
  const pathname = usePathname();

  /**
   * @returns {{ el: HTMLElement, hash: string } | null}
   */
  const resolveTarget = useCallback(
    (href) => {
      if (typeof href !== 'string' || !href.includes('#')) return null;

      const [rawPath, hash] = href.split('#');
      if (!hash) return null;

      // "#faq" (no path) always means the current page.
      const targetPath = rawPath || pathname;
      if (targetPath !== pathname) return null;

      const el = document.getElementById(hash);
      if (!el) return null;

      return { el, hash };
    },
    [pathname]
  );

  /**
   * Call from a click handler. Prevents default and scrolls only when the
   * anchor resolves on this page.
   *
   * `delay` is for the mobile drawer: close the menu first (so the body
   * scroll lock is released), then scroll.
   */
  const handleHashClick = useCallback(
    (e, href, { delay = 0 } = {}) => {
      const target = resolveTarget(href);
      if (!target) return;

      e.preventDefault();

      const run = () => {
        target.el.scrollIntoView(SCROLL_OPTIONS);
        window.history.pushState(null, '', `#${target.hash}`);
      };

      if (delay > 0) {
        setTimeout(run, delay);
      } else {
        run();
      }
    },
    [resolveTarget]
  );

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname);
    }
  }, []);

  return { handleHashClick, resolveTarget, scrollToTop };
}
