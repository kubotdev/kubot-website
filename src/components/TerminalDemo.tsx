import React, { useState } from 'react';
import { demos, commandOrder, kuboxDemos, kuboxCommandOrder, type Demo, type Line } from '../data/demos';

const renderLine = (line: Line, key: number) => (
  <div key={key}>
    <pre>
      {line.map((s, i) => (
        <span key={i} className={s.c}>
          {s.t}
        </span>
      ))}
    </pre>
  </div>
);

export const TerminalDemo: React.FC<{
  product?: 'kubot' | 'kubox';
  initial?: string;
}> = ({ product = 'kubot', initial }) => {
  const set: Record<string, Demo> = product === 'kubox' ? kuboxDemos : demos;
  const order = product === 'kubox' ? kuboxCommandOrder : commandOrder;
  const repo = product === 'kubox' ? 'kubotdev/kubox' : 'kubotdev/kubot';
  const [active, setActive] = useState(initial ?? order[0]);
  const demo = set[active] ?? set[order[0]];
  return (
    <div
      className="terminal"
      role="region"
      aria-label={`${product} demo terminal, showing ${demo.cmd}`}
    >
      <div className="term-bar">
        <div className="traffic" aria-hidden="true">
          <span style={{ background: '#F87171' }} />
          <span style={{ background: '#FBBF24' }} />
          <span style={{ background: '#34D399' }} />
        </div>
        <span />
        <span />
      </div>
      <div className="term-body">
        <div>
          <pre>
            <span className="t-prompt">➜ ~ </span>
            <span className="t-cmd">{demo.cmd}</span>
            <span className="cursor" aria-hidden="true" />
          </pre>
        </div>
        <hr className="t-divider" />
        <div className="term-scroll" aria-live="polite">
          {demo.lines.map(renderLine)}
        </div>
      </div>
      <div className="term-cmdbar" role="group" aria-label="demo commands">
        {order.map((c) => (
          <button key={c} aria-pressed={active === c} onClick={() => setActive(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="term-foot">
        <span>live demo — type a command above</span>
        <a href={`https://github.com/${repo}`}>see the real CLI →</a>
      </div>
    </div>
  );
};
