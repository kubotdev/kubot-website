import React, { useEffect, useRef } from 'react';
import { useRoute, type Product } from './router';
import { HubPage } from './pages/HubPage';
import { KubotPage } from './pages/KubotPage';
import { KuboxPage } from './pages/KuboxPage';

const TITLES: Record<Product, string> = {
  hub: 'kubotdev — kubot & kubox · open source Kubernetes tools',
  kubot: 'kubot — Kubernetes diagnostics for humans & agents',
  kubox: 'kubox — Disposable Kubernetes environments for AI agents',
};

export const App: React.FC = () => {
  const route = useRoute();
  const first = useRef(true);

  useEffect(() => {
    document.title = TITLES[route];
    // a route change is a new page: start at the top (but not on first load,
    // so a deep link / reload keeps the browser's own scroll restore)
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
  }, [route]);

  if (route === 'kubox') return <KuboxPage />;
  if (route === 'kubot') return <KubotPage />;
  return <HubPage />;
};
