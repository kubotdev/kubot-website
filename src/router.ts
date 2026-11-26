import { useEffect, useState } from 'react';

export type Product = 'hub' | 'kubot' | 'kubox';

/**
 * Tiny hash router — no dependencies, no server config: routes live in the
 * hash (#/, #/kubot, #/kubox) so the site works on any static host.
 *
 * Plain anchors (#install, #how, …) are NOT routes: the browser scrolls and
 * the route stays put. Links from before routing existed belong to the kubot
 * page, so an unknown anchor resolves there; #kox-* anchors resolve to kubox.
 */
const ROUTES: Record<string, Product> = {
  '#/': 'hub',
  '#/kubot': 'kubot',
  '#/kubox': 'kubox',
};

const parse = (hash: string): Product => {
  if (hash in ROUTES) return ROUTES[hash];
  if (hash.startsWith('#kox-')) return 'kubox';
  if (hash === '' || hash === '#') return 'hub';
  return 'kubot';
};

export const useRoute = (): Product => {
  const [route, setRoute] = useState<Product>(() => parse(window.location.hash));
  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash;
      if (h.startsWith('#/')) setRoute(parse(h));
      // plain anchors: leave the route alone, the browser does the scrolling
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
};
