import React from 'react';
import { Navbar } from '../components/Header';
import { SailingKubot } from '../components/SailingKubot';
import { BranchingKubox, KuboxGlyph } from '../components/BranchingKubox';
import { InstallBlock } from '../components/InstallBlock';
import { LoopDiagram } from '../components/KuboxSections';
import { Footer } from '../components/Misc';

const KUBOT_BULLETS = [
  'CrashLoop, OOM, scheduling, services, rollouts',
  'Terminal output, JSON, exit codes for CI',
  'MCP tools — the agent reasons over the facts',
];

const KUBOX_BULLETS = [
  'Quotas, default-deny network, TTL — by default',
  'k6 load tests + failure drills with evidence',
  'CLI, MCP server, and a GitHub Action for CI',
];

const HubCard: React.FC<{
  product: 'kubot' | 'kubox';
  tag: string;
  desc: string;
  bullets: string[];
}> = ({ product, tag, desc, bullets }) => (
  <article className="hub-card">
    <div className="hub-mark">
      {product === 'kubox' ? (
        <>
          <img src="./kubot-icon-nobg.png" alt="" width={44} height={44} />
          <KuboxGlyph size={26} />
        </>
      ) : (
        <img src="./kubot-icon-nobg.png" alt="" width={44} height={44} />
      )}
      <span>{product}</span>
    </div>
    <p className="hub-tag">{tag}</p>
    <p className="hub-desc">{desc}</p>
    <ul className="hub-bullets">
      {bullets.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
    <div className="btnrow" style={{ justifyContent: 'flex-start' }}>
      <a className="btn primary" href={`#/${product}`}>
        Explore {product} →
      </a>
      <a className="btn ghost" href={`https://github.com/kubotdev/${product}`}>
        GitHub
      </a>
    </div>
  </article>
);

export const HubPage: React.FC = () => (
  <div id="top">
    <Navbar product="hub" />
    <div className="wrap">
      <div className="brand-duo">
        <div className="duo-item">
          <SailingKubot size={150} />
          <div className="brand-name">
            <span className="bdot" />
            kubot
          </div>
        </div>
        <div className="duo-item">
          <BranchingKubox size={150} />
          <div className="brand-name">
            <span className="bdot kdot" />
            kubox
          </div>
        </div>
      </div>
      <div className="center">
        <div className="hero-meta">OPEN SOURCE · GO · KUBERNETES · TWO TOOLS · FREE</div>
        <div className="hero-copy">
          <h1>Diagnose it. Break it. Prove it.</h1>
          <p className="hero-sub">
            kubot tells you why Kubernetes broke. kubox gives your agent a safe
            place to make it right — and a pass/fail signal it can read.
          </p>
        </div>
      </div>
    </div>

    <main>
      <section className="block" id="products">
        <div className="wrap">
          <div className="secnum">TWO TOOLS, ONE LOOP</div>
          <div className="hub-grid">
            <HubCard
              product="kubot"
              tag="Kubernetes diagnostics for humans & agents."
              desc="When Kubernetes breaks, kubot tells you why — read-only, deterministic findings with evidence and next steps."
              bullets={KUBOT_BULLETS}
            />
            <HubCard
              product="kubox"
              tag="Disposable Kubernetes environments for AI agents."
              desc="Deploy a slice into an isolated namespace, load-test it, break it on purpose, prove the fix — then it's gone."
              bullets={KUBOX_BULLETS}
            />
          </div>
        </div>
      </section>

      <section className="block" id="loop">
        <div className="wrap">
          <div className="secnum">THE LOOP</div>
          <p className="lede">
            The two tools tell one story: <strong>kubox</strong> gives you a
            place where breaking things is safe, <strong>kubot</strong> explains
            what actually broke, and the fix has to prove itself before it
            merges.
          </p>
          <LoopDiagram />
        </div>
      </section>

      <section className="block" id="install">
        <div className="wrap">
          <div className="secnum">INSTALL</div>
          <div className="install-duo">
            <div>
              <h4>kubot — diagnose</h4>
              <InstallBlock product="kubot" />
            </div>
            <div>
              <h4>kubox — verify</h4>
              <InstallBlock product="kubox" />
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="cta">
        <div className="wrap">
          <div className="cta">
            <h2 className="cta-title">Pick a side of the loop.</h2>
            <p className="cta-sub">
              Cluster broke? Ask kubot. Change to prove? Hand it to kubox.
            </p>
            <div className="btnrow" style={{ justifyContent: 'flex-start' }}>
              <a className="btn primary" href="#/kubot">
                Explore kubot
              </a>
              <a className="btn ghost" href="#/kubox">
                Explore kubox
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <Footer product="hub" />
  </div>
);
