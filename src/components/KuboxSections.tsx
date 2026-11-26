import React from 'react';
import { FeatureList, CapabilityList, WhyList, type Feature } from './Sections';

// Kubox content mirrors the README: slice → environment → load → drill → verdict.

const koxFeatures: Feature[] = [
  {
    n: '01',
    t: 'Scaffold a slice',
    code: 'kubox init',
    d: 'A slice is a kubox.yaml describing your app, its in-cluster neighbors, and quotas. kubox init writes one with a starter k6 test, so the loop starts in one command.',
  },
  {
    n: '02',
    t: 'Disposable environments',
    code: 'kubox up · TTL',
    d: 'One command deploys the slice into an isolated namespace: resource quotas, default-deny network policy, a scoped ServiceAccount, and a TTL — a crashed agent cannot leak one.',
  },
  {
    n: '03',
    t: 'Re-sync, not rebuild',
    code: 'kubox up (again)',
    d: 'Re-running up updates the resources, refreshes the TTL, and rolls pods to pick up rebuilt images — fix, re-sync, re-test, in place.',
  },
  {
    n: '04',
    t: 'Load tests that gate',
    code: 'kubox test load',
    d: 'k6 against the environment’s app endpoint. Thresholds decide pass/fail; p50/p95/p99, RPS and error rate come back as evidence.',
  },
  {
    n: '05',
    t: 'Failure drills with evidence',
    code: 'kubox test drill',
    d: 'Restart a dependency and verify the app recovers, hold it under load and verify the HPA scales, restart a volume and verify its data survives. Health preflight first, per-phase timings after.',
  },
  {
    n: '06',
    t: 'Built for humans and agents',
    code: 'MCP · GitHub Action · JSON',
    d: 'A CLI for people, an MCP server for agents, a GitHub Action for CI — all returning the same versioned report envelope and exit codes.',
  },
];

const koxCapsLeft = [
  'Slice scaffolding (kubox init)',
  'docker build + kind load',
  'Namespace isolation',
  'Quotas + default-deny network',
  'Automatic TTL expiry',
  'Re-syncable environments',
  'k6 load tests + thresholds',
  'dependency-restart drills',
  'volume-survives drills',
  'scale-under-load drills',
];

const koxCapsRight = [
  'Health preflight before faults',
  'Per-phase recovery evidence',
  'kubot diagnosis check (--kubot)',
  'exec into a toolbox pod',
  'list / status / down',
  'JSON report envelope, schema 1.0.0',
  'Exit codes 0 / 1 / 3',
  'GitHub Action for CI',
  'MCP server — 8 tools',
  'Works with any kubeconfig cluster',
];

const koxWhy = [
  [
    'Not a shared cluster.',
    'A sandbox.',
    'Every environment is a fresh namespace with quotas, network policy and a TTL — nothing leaks between runs, nothing reaches production.',
  ],
  [
    'Not a mock.',
    'Real Kubernetes.',
    'Real pods, real services, real PVCs. The drills restart real dependencies and watch what actually happens next.',
  ],
  [
    'Not flaky CI.',
    'A verdict.',
    'Load thresholds and recovery windows decide pass/fail; the exit code gates the merge with evidence attached.',
  ],
  [
    'Not just for humans.',
    'Built for agents.',
    'MCP tools and a versioned JSON envelope. The agent fixes; kubox proves it — and kubot explains what it finds.',
  ],
];

export const KoxFeatures: React.FC = () => <FeatureList items={koxFeatures} />;

export const KoxCaps: React.FC = () => <CapabilityList left={koxCapsLeft} right={koxCapsRight} />;

export const KoxWhy: React.FC = () => <WhyList items={koxWhy} />;

/**
 * Slice → disposable namespace → the three things you do inside it.
 */
export const SliceDiagram: React.FC = () => (
  <div className="diagram-box" role="img" aria-label="a slice directory with kubox.yaml is deployed by kubox up into a disposable namespace with quotas, default-deny network policy, scoped service account and a TTL, where load tests, drills and exec run">
    <pre>{`   myapp.kubox/kubox.yaml            the slice
   ┌──────────────────────────────┐
   │ app: image · port · probes   │
   │ dependencies: inventory,     │
   │             postgres (PVC)   │
   │ quotas: cpu · memory · pods  │
   └──────────────┬───────────────┘
                  │  kubox up myapp.kubox --name N --ttl 1h
                  ▼
   namespace kubox-N — disposable
   ┌──────────────────────────────┐
   │ resource quotas              │
   │ default-deny network policy  │
   │ scoped ServiceAccount        │
   │ TTL — expires on its own     │
   └──────────────┬───────────────┘
                  │
      ┌───────────┼───────────┐
      ▼           ▼           ▼
   test load   test drill    exec`}</pre>
  </div>
);

/**
 * The loop the two tools share — kubox breaks it on purpose, kubot explains
 * why it stayed broken, the fix goes back through the same gates.
 */
export const LoopDiagram: React.FC = () => (
  <div className="diagram-box" role="img" aria-label="the loop: kubox provisions an environment and runs load and drill tests; on failure kubot diagnoses the root cause; the fix re-enters the loop until verification passes">
    <pre>{`   kubox up
     │   deploy the slice into a disposable namespace
     ▼   (quotas · default-deny · TTL)
   environment ──────────▶ kubox test load ──────────▶ kubox test drill
                             │ FAIL                     │ FAIL
                             └──────────┬───────────────┘
                                        ▼
                              kubot why <workload>      ← root cause + evidence
                                        │
                                        ▼
                                       fix
                                        │
                                        ▼
                              kubox up  (re-sync)  ──▶ back into the loop
                                        │
                       Verification: PASS on every gate
                                        ▼
                              merge with proof ─▶ environment expires`}</pre>
  </div>
);
