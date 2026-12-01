import React from 'react';
import { BrandHero, Navbar } from '../components/Header';
import { TerminalDemo } from '../components/TerminalDemo';
import { InstallBlock } from '../components/InstallBlock';
import { SliceDiagram, KoxFeatures, KoxCaps, KoxWhy } from '../components/KuboxSections';
import { MCPSection, FinalCTA, Footer } from '../components/Misc';

export const KuboxPage: React.FC = () => (
  <div id="top">
    <Navbar product="kubox" />
    <div className="wrap">
      <BrandHero product="kubox" />
      <div className="center">
        <div className="hero-meta">OPEN SOURCE · GO · KUBERNETES · FREE</div>
        <div className="hero-copy">
          <h1>Disposable Kubernetes environments for AI agents.</h1>
          <p className="hero-sub">
            Load-test it, break it on purpose, prove the fix — then it&apos;s gone.
          </p>
        </div>
      </div>
    </div>

    <section className="block">
      <div className="wrap-wide">
        <div className="secnum">SEE IT IN ACTION</div>
        <div className="wallpaper" style={{ marginTop: 0 }}>
          <video
            src="/kubox-launch3.mp4"
            autoPlay
            muted
            loop
            controls
            playsInline
            style={{ width: '100%', display: 'block', borderRadius: 8 }}
          />
        </div>
      </div>
    </section>

    <section className="block">
      <div className="wrap-wide">
        <div className="secnum">COMMANDS</div>
        <div className="wallpaper" style={{ marginTop: 0 }}>
          <TerminalDemo product="kubox" />
        </div>
      </div>
    </section>

    <main>
      <section className="block" id="kox-install">
        <div className="wrap center">
          <p className="hero-text">
            Stand up a real, disposable slice of Kubernetes — quotas, network
            policy, a TTL — run your tests against it, and tear it all down
            with the same command.
          </p>
          <div style={{ height: 26 }} />
          <InstallBlock product="kubox" />
          <div className="cloudrow">
            <strong>Works with any Kubernetes:</strong>
            <div>
              <span>kind</span>·<span>minikube</span>·<span>EKS</span>·
              <span>GKE</span>·<span>AKS</span>·<span>k3s</span>
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="kox-how">
        <div className="wrap">
          <div className="secnum">HOW IT WORKS</div>
          <h2 className="sec" style={{ display: 'none' }}>How it works</h2>
          <p className="lede">
            You define a <strong>slice</strong> — a kubox.yaml describing the
            app under test, its immediate in-cluster neighbors, and resource
            quotas. kubox deploys it into a disposable namespace, runs whatever
            tests you point at it, and deletes it. Nothing to clean up.
          </p>
          <SliceDiagram />
        </div>
      </section>

      <section className="block" id="kox-features">
        <div className="wrap">
          <div className="secnum">FEATURES</div>
          <p className="lede">
            From scaffold to verdict: environments that expire on their own,
            load tests with thresholds, failure drills with per-phase evidence —
            and one report envelope your CI and your agent can read.
          </p>
          <KoxFeatures />
        </div>
      </section>

      <section className="block" id="kox-mcp">
        <div className="wrap">
          <div className="secnum">MCP — LET YOUR AGENT DRIVE THE LOOP</div>
          <MCPSection product="kubox" />
        </div>
      </section>

      <section className="block" id="kox-capabilities">
        <div className="wrap">
          <div className="secnum">CORE CAPABILITIES</div>
          <KoxCaps />
        </div>
      </section>

      <section className="block" id="kox-why">
        <div className="wrap">
          <div className="secnum">WHY KUBOX</div>
          <div style={{ height: 18 }} />
          <KoxWhy />
        </div>
      </section>

      <section className="block" id="kox-cta">
        <div className="wrap">
          <FinalCTA product="kubox" />
        </div>
      </section>
    </main>

    <Footer product="kubox" />
  </div>
);
