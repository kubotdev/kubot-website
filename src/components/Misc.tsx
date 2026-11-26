import React from 'react';

const MCP_JSON: Record<'kubot' | 'kubox', string> = {
  kubot: `{
  "mcpServers": {
    "kubot": {
      "command": "kubot",
      "args": ["--context", "my-cluster", "mcp"]
    }
  }
}`,
  kubox: `{
  "mcpServers": {
    "kubox": {
      "command": "kubox",
      "args": ["mcp"],
      "env": { "KUBECONFIG": "/path/to/kubeconfig" }
    }
  }
}`,
};

type Tok =
  | { k: 'key'; v: string }
  | { k: 'str'; v: string }
  | { k: 'punc'; v: string };

const highlightJson = (src: string): Tok[][] => {
  const lines = src.split('\n');
  return lines.map((line) => {
    const toks: Tok[] = [];
    const re = /("[^"]*")(\s*:)?|([\[\]{},:])/g;
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(line)) !== null) {
      if (m.index > last) toks.push({ k: 'punc', v: line.slice(last, m.index) });
      if (m[1] !== undefined) {
        toks.push({ k: m[2] !== undefined ? 'key' : 'str', v: m[1] });
        if (m[2] !== undefined) toks.push({ k: 'punc', v: m[2] });
      } else {
        toks.push({ k: 'punc', v: m[3] });
      }
      last = m.index + m[0].length;
    }
    if (last < line.length) toks.push({ k: 'punc', v: line.slice(last) });
    return toks;
  });
};

export const JsonPanel: React.FC<{ json: string; label: string }> = ({ json, label }) => (
  <div className="json-panel" role="img" aria-label={label}>
    <pre>
      {highlightJson(json).map((toks, i) => (
        <div key={i}>
          {toks.map((t, j) => (
            <span key={j} className={t.k === 'key' ? 'j-key' : t.k === 'str' ? 'j-str' : 'j-punc'}>
              {t.v}
            </span>
          ))}
        </div>
      ))}
    </pre>
  </div>
);

const Code: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <code className="c-blue">{children}</code>
);

export const MCPSection: React.FC<{ product?: 'kubot' | 'kubox' }> = ({ product = 'kubot' }) => {
  if (product === 'kubox') {
    return (
      <div>
        <p className="mcp-body">
          <Code>kubox mcp</Code> speaks the Model Context Protocol on stdio, so a
          coding agent can drive the whole loop itself: create an environment,
          load-test it, break it, fix it, re-sync, verify, tear down. It
          exposes deterministic tools only — <Code>up</Code>,{' '}
          <Code>build</Code>, <Code>down</Code>, <Code>exec</Code>,{' '}
          <Code>list</Code>, <Code>status</Code>, <Code>test_load</Code> and{' '}
          <Code>test_drill</Code> — and lets the connected model do the
          deciding. No AI key involved: the tools return the same pass/fail
          report the CLI prints.
        </p>
        <div className="secnum" style={{ marginTop: 32 }}>
          ADD IT TO ANY MCP CLIENT (CLAUDE, CURSOR, CODEX, …)
        </div>
        <JsonPanel json={MCP_JSON.kubox} label="kubox MCP client configuration JSON" />
        <div className="split2">
          <div>
            <h4>Safe by construction</h4>
            <p>
              Every environment is namespace-scoped: quotas, default-deny
              network policy, a scoped ServiceAccount and a mandatory TTL. An
              agent cannot leak one or touch anything outside its label set —
              production stays out of reach by construction.
            </p>
          </div>
          <div>
            <h4>Reports, not vibes</h4>
            <p>
              <Code>test_load</Code> and <Code>test_drill</Code> return the
              versioned JSON envelope: status, environment health, per-phase
              evidence. With <Code>--kubot</Code> the drill appends a
              non-gating diagnosis check from kubot.
            </p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <p className="mcp-body">
        <Code>kubot mcp</Code> speaks the Model Context Protocol on stdio, so an
        AI agent can call kubot as a read-only tool. It exposes deterministic
        tools only — <Code>inspect</Code> (cluster or workload findings as JSON)
        and <Code>why</Code> (requires <Code>workload</Code>) — and lets the
        connected model do the explaining. No AI key involved: the agent reasons
        over the same findings the CLI computes.
      </p>
      <div className="secnum" style={{ marginTop: 32 }}>
        ADD IT TO ANY MCP CLIENT (CLAUDE, CURSOR, CODEX, …)
      </div>
      <JsonPanel json={MCP_JSON.kubot} label="kubot MCP client configuration JSON" />
      <div className="split2">
        <div>
          <h4>Read-only by construction</h4>
          <p>
            With flags set, the agent calls <Code>inspect</Code> with no
            arguments; stdio has no per-call connection, so point it at a cluster
            via <Code>--context</Code>. kubot only GETs/LISTs, so there&apos;s
            nothing an agent can break through it.
          </p>
        </div>
        <div>
          <h4>Tools, prompts, and resources</h4>
          <p>
            It also exposes a <Code>diagnose</Code> prompt — a one-click
            &ldquo;inspect and give me a prioritized diagnosis&rdquo; workflow —
            and a <Code>kubot://schema</Code> resource with the versioned inspect
            JSON Schema.
          </p>
        </div>
      </div>
    </div>
  );
};

export const FinalCTA: React.FC<{ product?: 'kubot' | 'kubox' }> = ({ product = 'kubot' }) =>
  product === 'kubox' ? (
    <div className="cta">
      <h2 className="cta-title">Break it. Safely.</h2>
      <p className="cta-sub">
        Disposable namespaces, real load tests, real failure drills. One
        pass/fail signal your agent can read — then it&apos;s all gone.
      </p>
      <div className="btnrow" style={{ justifyContent: 'flex-start' }}>
        <a className="btn primary" href="#kox-install">
          Install kubox
        </a>
        <a className="btn ghost" href="https://github.com/kubotdev/kubox">
          View on GitHub
        </a>
      </div>
    </div>
  ) : (
    <div className="cta">
      <h2 className="cta-title">Point it at a cluster.</h2>
      <p className="cta-sub">
        Read-only by default. No dashboard to operate. No agent to deploy. Just
        diagnostics.
      </p>
      <div className="btnrow" style={{ justifyContent: 'flex-start' }}>
        <a className="btn primary" href="#install">
          Install kubot
        </a>
        <a className="btn ghost" href="https://github.com/kubotdev/kubot">
          View on GitHub
        </a>
      </div>
    </div>
  );

export const Footer: React.FC<{ product?: 'hub' | 'kubot' | 'kubox' }> = ({ product = 'kubot' }) => {
  if (product === 'kubox') {
    return (
      <footer className="site-footer">
        <div className="wrap">
          <div className="foot-row">
            <span>kubox — FREE</span>
            <nav aria-label="footer">
              <a href="https://github.com/kubotdev/kubox">GitHub</a>
              <a href="https://github.com/kubotdev/kubox/tree/main/docs">Docs</a>
              <a href="https://github.com/kubotdev/kubox/releases">Releases</a>
              <a href="https://github.com/kubotdev/kubox/blob/main/docs/mcp.md">MCP</a>
            </nav>
            <span>go · kubernetes</span>
          </div>
        </div>
      </footer>
    );
  }
  if (product === 'hub') {
    return (
      <footer className="site-footer">
        <div className="wrap">
          <div className="foot-row">
            <span>kubotdev — open source</span>
            <nav aria-label="footer">
              <a href="https://github.com/kubotdev">GitHub</a>
              <a href="#/kubot">kubot</a>
              <a href="#/kubox">kubox</a>
              <a href="https://github.com/kubotdev/kubot/tree/main/docs">Docs</a>
            </nav>
            <span>go · kubernetes</span>
          </div>
        </div>
      </footer>
    );
  }
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-row">
          <span>kubot — FREE</span>
          <nav aria-label="footer">
            <a href="https://github.com/kubotdev/kubot">GitHub</a>
            <a href="https://github.com/kubotdev/kubot/tree/main/docs">Docs</a>
            <a href="https://github.com/kubotdev/kubot/blob/main/CHANGELOG.md">Changelog</a>
            <a href="https://github.com/kubotdev/kubot/blob/main/docs/mcp.md">MCP</a>
          </nav>
          <span>go · kubernetes</span>
        </div>
      </div>
    </footer>
  );
};
