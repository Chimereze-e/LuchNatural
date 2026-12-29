import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const titles = {
  '/': 'Skincare Products',
  '/products': 'Our Products',
  '/about': 'About',
  '/contact': 'Contact Us',
  '/cart': 'Shopping Cart',
  '/checkout': 'Checkout',
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms and Conditions',
  '/cookies': 'Cookie Policy',
  '/refunds': 'Refund Policy',
};

// On each page change: update the tab title, go to the top, and move keyboard
// and screen reader focus to the new page's content.
export default function RouteEffects() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    document.title = `${titles[pathname.toLowerCase()] || 'Page not found'} | LuchNatural`;
    if (previous.current !== pathname) {
      previous.current = pathname;
      window.scrollTo(0, 0);
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  }, [pathname]);

  return null;
}
