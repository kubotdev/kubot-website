import React, { useEffect, useState } from 'react';
import { SailingKubot } from './SailingKubot';
import { BranchingKubox, KuboxGlyph } from './BranchingKubox';
import type { Product } from '../router';

const GhIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

const useStars = (repo: string): string | null => {
  const [stars, setStars] = useState<string | null>(null);
  useEffect(() => {
    fetch(`https://api.github.com/repos/${repo}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (j && typeof j.stargazers_count === 'number') setStars(String(j.stargazers_count));
      })
      .catch(() => undefined);
  }, [repo]);
  return stars;
};

export const GhPill: React.FC<{ repo: string }> = ({ repo }) => {
  const stars = useStars(repo);
  return (
    <a className="gh-pill" href={`https://github.com/${repo}`}>
      <span className="gh-left">
        <GhIcon /> {repo.split('/')[1]}
      </span>
      {stars !== null && <span className="gh-stars">★ {stars}</span>}
    </a>
  );
};

export const BrandHero: React.FC<{ product: 'kubot' | 'kubox' }> = ({ product }) =>
  product === 'kubox' ? (
    <div className="brand-hero">
      <BranchingKubox size={200} />
      <div className="brand-name">
        <span className="bdot kdot" />
        kubox
      </div>
    </div>
  ) : (
    <div className="brand-hero">
      <SailingKubot size={200} />
      <div className="brand-name">
        <span className="bdot" />
        kubot
      </div>
    </div>
  );

const NavSwitch: React.FC<{ product: Product }> = ({ product }) => (
  <div className="nav-switch" role="group" aria-label="choose product">
    <a href="#/kubot" aria-current={product === 'kubot' ? 'page' : undefined}>
      kubot
    </a>
    <a href="#/kubox" aria-current={product === 'kubox' ? 'page' : undefined}>
      kubox
    </a>
  </div>
);

const NavBrand: React.FC<{ product: Product }> = ({ product }) => {
  if (product === 'hub') {
    return (
      <a className="nav-brand" href="#/" aria-label="kubotdev home">
        <span className="nav-marks">
          <img src="./kubot-icon-nobg.png" alt="" width={22} height={22} />
          <KuboxGlyph size={15} />
        </span>
        <span>kubotdev</span>
      </a>
    );
  }
  return (
    <a className="nav-brand" href="#/" aria-label={`${product} home`}>
      <img src="./kubot-icon-nobg.png" alt="" width={24} height={24} />
      {product === 'kubox' && <KuboxGlyph size={14} />}
      <span>{product}</span>
    </a>
  );
};

export const Navbar: React.FC<{ product: Product }> = ({ product }) => (
  <header className="site-nav">
    <div className="wrap nav-inner">
      <NavBrand product={product} />
      <NavSwitch product={product} />
      <nav className="nav-links" aria-label="primary">
        {product === 'hub' ? (
          <>
            <a href="https://github.com/kubotdev">GitHub</a>
            <a href="https://github.com/kubotdev/kubot/tree/main/docs">Docs</a>
          </>
        ) : product === 'kubox' ? (
          <>
            <a href="#kox-how">How it works</a>
            <a href="#kox-features">Features</a>
            <a href="#kox-mcp">MCP</a>
            <a href="https://github.com/kubotdev/kubox/tree/main/docs">Docs</a>
          </>
        ) : (
          <>
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#mcp">MCP</a>
            <a href="https://github.com/kubotdev/kubot/tree/main/docs">Docs</a>
          </>
        )}
      </nav>
      {product === 'hub' ? (
        <a className="gh-pill" href="https://github.com/kubotdev">
          <span className="gh-left">
            <GhIcon /> kubotdev
          </span>
        </a>
      ) : (
        <GhPill repo={product === 'kubox' ? 'kubotdev/kubox' : 'kubotdev/kubot'} />
      )}
    </div>
  </header>
);
