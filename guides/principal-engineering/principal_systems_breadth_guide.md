<div align="center">

# Closing the L6 → L7 Gap: End-to-End Systems Breadth Beyond Client

[<kbd>&nbsp;Guide Hub&nbsp;</kbd>](../../README.md) [<kbd>&nbsp;0. L1–L5 Boundaries&nbsp;</kbd>](#0-unit-of-abstraction--boundary-of-control-l1l5) [<kbd>&nbsp;16-Week Roadmap&nbsp;</kbd>](#16-week-roadmap-at-a-glance) [<kbd>&nbsp;Pillar 1: Distributed&nbsp;</kbd>](#pillar-1-distributed-systems-foundations-weeks-15) [<kbd>&nbsp;Pillar 2: APIs & Edge&nbsp;</kbd>](#pillar-2-api-contract--edge-routing-architecture-weeks-69) [<kbd>&nbsp;Pillar 3: Observability&nbsp;</kbd>](#pillar-3-observability-qoe-telemetry-pipelines--slos-weeks-1013) [<kbd>&nbsp;Pillar 4: RFCs & L7&nbsp;</kbd>](#pillar-4-executive-rfcs-capacity-math--l7-system-design-weeks-1416) [<kbd>&nbsp;Reading List&nbsp;</kbd>](#minimal-high-signal-reading-list-no-bloat)

</div>

**Target Audience:** Staff Client / Platform Engineer (React/TS/Smart TV + AWS CDK/Terraform/Node/Python) closing the backend, distributed systems, API/edge contract, and observability gap for **Principal (L7)** scope and interviews.

**Design Principles (Aphantasia-Friendly & Sustainable):**
* **Zero hand-waving:** Every concept is expressed as explicit **invariants, failure matrices, state transitions, equations, and concrete schemas**—not vague "visualize the cloud" metaphors.
* **3–5 hours/week pace (16-week roadmap):** Built for sustainable long-term mastery alongside work, recovery, or interviewing—never crunch.
* **Anchored in what you already shipped:** Every backend concept connects directly to Smart TV streaming, `dash.js`/DRM, S3/CloudFront SPAs, and AWS CDK/Terraform.

---

## Quick Symbol & Acronym Decoder (Plain-English Cheat Sheet)

| Term / Symbol | Say It Aloud | 1-Line Plain Meaning | Tiny Concrete Example |
| :--- | :--- | :--- | :--- |
| `QPS` | *"queries per second"* | Incoming requests hitting a service each second. | `20,000 QPS` during a simulcast drop. |
| `p95` / `p99` | *"95th / 99th percentile"* | Latency ceiling that 95% (or 99%) of requests beat — catches tail pain averages hide. | `p99 = 450ms` means the slowest 1% wait `> 450ms`. |
| `OCC` / `ETag` | *"optimistic lock / version tag"* | Check record `version` before writing; reject stale edits with `409`/`412`. | `If-Match: "v12"` prevents two tabs overwriting each other. |
| `LSN` | *"log sequence number"* | Monotonic database commit counter used to pin read-your-writes. | Route reads to a replica caught up to `LSN >= 9812`. |
| `⌊N/2⌋ + 1` | *"floor of N/2 plus 1"* | Strict majority quorum needed by Raft/Paxos (`⌊ ⌋` = round down). | For `N = 5` nodes: `⌊5/2⌋ + 1 = 3` nodes must agree. |
| `PACELC` | *"Partition → A/C, Else → L/C"* | During network splits trade Availability vs. Consistency; normally trade Latency vs. Consistency. | Local replica reads are faster (`L`) than cross-region quorum (`C`). |
| `RED` / `USE` | *"Rate-Errors-Duration / Util-Sat-Errors"* | Two fast health checklists: `RED` for APIs/services; `USE` for CPU/disk/network hardware. | Watch API Error rate + `p99` Duration (`RED`) and CPU queue (`USE`). |
| `BFF` | *"Backend for Frontend"* | Thin API aggregator tailored to one client surface (e.g., Smart TV) with strict timeouts. | Living-room BFF merges Catalog + Continue Watching into 1 payload. |

---

## 0. Unit of Abstraction & Boundary of Control (L1–L5)

Calling a system "high-level" or "low-level" shifts with the speaker's seat: an infra engineer's Kubernetes Pod is a backend engineer's runtime substrate. Replacing relative labels with **Unit of Execution** (what gets scheduled) and **Boundary of Control** (what you own vs. what the platform abstracts) removes that ambiguity.

| Layer | Name & Abstraction | Unit of Execution | What Is Abstracted | Boundary of Control |
| :--- | :--- | :--- | :--- | :--- |
| **L1** | **Hardware & Virtualization** *(Machine)* | Bare Metal / VM | Silicon, hypervisor, physical NICs | Guest OS, kernel, patches, hardware |
| **L2** | **Host OS & Kernel** *(Process)* | OS Process / Container | CPU scheduling, virtual memory, I/O | User-space deps, runtime, host lifecycle |
| **L3** | **Cluster Orchestration** *(Fleet)* | Workload / Pod (Kubernetes) | Host boundaries into a fungible pool | CPU/memory limits, network policies, replicas |
| **L4** | **App Platform / PaaS** *(Runtime)* | App Artifact / Container | Cluster topology, node scaling, ingress | App config, env vars, built artifact |
| **L5** | **Serverless / FaaS** *(Event & Isolate)* | Function / Edge Isolate | Processes, servers, scale-to-zero | Pure event-triggered business logic |

* **Frontend vs. Backend Overlap Zones:** Both sides meet at **L5 Edge/BFF** (SSR, SPA deep-link rewrites, CSP headers), **L3/L4 Typed Wire Contracts** (OpenAPI schemas, `HttpApiError` taxonomies), **Real-Time Framing** (WSS/SSE), and **End-to-End Telemetry** (`traceparent` propagation).
* **Hard Trust & Durability Boundaries:** Never blur authority or persistence across the boundary. Browser storage is quota-evictable and client code is untrusted; authoritative auth, KMS signing, and ACID/TTL persistence stay strictly server-side.
* **L4-over-L3 Portable Capability Ports:** Rather than leaking raw Kubernetes CRDs or cloud-vendor SDKs into application manifests, portable L4 workloads target `ContainerWorkloadPort` (replicas, health probes, resource caps) and `StatefulResourceClaimPort` (`database`, `cache`, `objectStore`, `secretReference` with explicit `deletionPolicy` and workload-identity binding), compiling cleanly onto L3 Kubernetes (`Deployment`, Crossplane `Claim`, `ExternalSecret`, `NetworkPolicy`) or managed PaaS.

```mermaid
flowchart TB
  subgraph L5["L5: Serverless, Edge & Build-Once Delivery"]
    FE5["FE L5: Immutable SPA Bundle and CDN"]
    OV5["Overlap: Edge Workers, BFF Auth, CSP"]
    BE5["BE L5: Event FaaS and Stream Triggers"]
  end

  subgraph L4["L4: App Composition and Portable Ports"]
    FE4["FE L4: Feature State, Selectors and Contracts"]
    OV34["Overlap: OpenAPI, Error Codes, traceparent"]
    BE4["BE L4: ContainerWorkloadPort and StatefulResourceClaimPort"]
  end

  subgraph L3["L3: Cluster Orchestration and Service DI"]
    FE3["FE L3: UI Components and Device Capabilities"]
    BE3["BE L3: Kubernetes Pods, Crossplane Claims, NetworkPolicy"]
  end

  subgraph L2["L2: Host OS, Browser Sandbox and Process"]
    FE2["FE L2: DOM, Event Loop, Web Workers"]
    BE2["BE L2: OS Processes, Connection Pools, Backpressure"]
  end

  subgraph L1["L1: Hardware, Media and Kernel Primitives"]
    FE1["FE L1: WebGL, WASM, MSE and EME Enclaves"]
    BE1["BE L1: VMs, epoll, WAL and HSM or KMS"]
  end

  FE5 --- OV5 --- BE5
  FE4 --- OV34 --- BE4
  FE5 --> FE4 --> FE3 --> FE2 --> FE1
  BE5 --> BE4 --> BE3 --> BE2 --> BE1
  OV34 -.->|"Hard Trust and Durability Boundary"| BE3
```

### 0.1 Acyclic Governance Stratification (L0/L1/L2) & Stage-2 Bootstrapping Gates

* **Plain-Word Definition:** *(Colloquially: "a rulebook cannot grade itself, and a new generator must pass its own validator before shipping.")* Just as **Tarski's object/metalanguage hierarchy** and **Lean 4's universe tower (`Type 0 : Type 1 : Type 2`)** forbid circular self-reference, multi-repo engineering governance must form an **acyclic DAG (`L0 → L1 → L2`)**. When upgrading a compiler, schema generator, or policy engine, **Stage-2 dogfooding gates** prove the new tool validates both its own source and its own outputs.
* **Acyclic L0 / L1 / L2 Governance Stratification:**
  * **`L0` (Core Invariants & Schemas):** Pure, vendor-neutral rules, type contracts, and base schemas. `L0` never imports `L1` or `L2`.
  * **`L1` (Shared Platform & Toolchain):** Linters, code generators, and shared runtime adapters that implement `L0` invariants.
  * **`L2` (Service & Application Composition):** Product services, BFFs, and UI apps that consume `L0` contracts and `L1` tools.
  * **Why Acyclicity Matters:** If `L0` depends on `L1` or `L2`, a breaking change in an app repo can deadlock the core validator—creating a Russell-style circular dependency where no layer can be verified independently.

```lean
-- Lean 4 Universe Stratification Analogy: Type 0 : Type 1 : Type 2
-- Lower layers (L0) never depend on higher layers (L1, L2).
def l0Contract : Type 0 := Nat          -- Base data/contract universe
def l1Tooling  : Type 1 := Type 0       -- Tooling that checks L0 contracts
def l2MetaGate : Type 2 := Type 1       -- Meta-gate that verifies L1 tooling
```

* **Stage-0 / Stage-1 / Stage-2 Dogfooding Gates:**
  * **Stage 0 (Seed):** The previous stable release (`Check_old`) builds and checks `Source_new`, producing `Check_new` / `Generate`.
  * **Stage 1 (Self-Host):** `Check_new` runs against `Source_new` (`Check_new(Source_new) = PASS`).
  * **Stage 2 (Output Dogfooding):** Every generated artifact (OpenAPI client, IAM policy, or config bundle) must pass the new validator (`Validate(Generate(x)) = PASS`) before the release is promoted.

```mermaid
flowchart LR
  L0["L0: Core Invariants and Schemas"] -->|"Checked by"| L1["L1: Toolchain and Generators"] -->|"Consumed by"| L2["L2: Services and Apps"]
  S0["Stage 0: Check_old(Source_new)"] --> S1["Stage 1: Check_new(Source_new) = PASS"] --> S2["Stage 2: Validate(Generate(x)) = PASS"]
```

### 0.2 Finite-Domain L0 Lifting & the Anti-Over-Abstraction Boundary

* **Plain-Word Definition:** *(Colloquially: "give shared closed choices one locked dictionary at the bottom of the dependency tree, and leave local prose alone.")* When the same finite set of modes, statuses, or routing keys appears in two or more modules—or crosses a network, storage, or DOM boundary—lift it into a frozen `L0` `as const` enum-object with a one-line type guard and an exhaustive `Record<ClosedKey, V>` dispatch table. Conversely, **do not lift** standard platform tokens, one-off UI copy, test-only fixtures, or pedagogical inline literals—over-lifting turns readable local code into an indirection maze.
* **Formal Boundary (`Lift` vs. `Leave Unlifted`):**
  * **Lift to `L0` (`ClosedKey`):** A **closed-world discriminant** (a small, enumerable set of states, error codes, or protocol modes) or **duplicated dispatch/config object** that either (a) is referenced in `>= 2` files or (b) crosses a module, network, or DOM boundary.
  * **Leave Unlifted (`Local`):** Standard platform/DOM tokens (`'click'`, `'GET'`, `'utf-8'`, `'application/json'`), one-off UI prose or labels, test-only fixtures, and inline pedagogical literals in examples.
  * **Bottom-Up DAG Sweep Order (`L0 -> L1 -> L2`):** Always lift `L0` contracts first, then update `L1` shared adapters/validators to import from `L0`, and finally wire `L2` services/apps. Sweeping top-down (`L2 -> L0`) risks inventing duplicate local definitions before the canonical `L0` key exists.

| Candidate Literal or Object | Crosses Boundary or `>= 2` Files? | Action | Rationale |
| :--- | :---: | :--- | :--- |
| **Closed-world discriminant** (e.g. `'OPEN' \| 'HALF_OPEN' \| 'CLOSED'`) | Yes | **Lift to `L0`** | Prevents typo drift (`'HALF-OPEN'`) and enables exhaustive `Record` dispatch |
| **Duplicated dispatch / config map or `*_DEFAULTS`** (e.g. `HttpDefaults.TimeoutMs`, retry tables in 2+ services) | Yes | **Lift to `L0`** | Single source of truth; prevents silent divergence across callers |
| **Domain-scoped `i18n`-ready UI copy catalog** (e.g. `RouteLabelKey.Home` resolved via `t`) | Yes | **Lift to `L0`** | Enforces canonical keyset and localization completeness across views |
| **Standard platform / DOM token** (`'GET'`, `'POST'`, `'click'`, `'utf-8'`) | N/A (Platform) | **Leave unlifted** | Already standardized by the runtime/DOM spec; wrapping adds zero safety |
| **One-off local UI prose, test fixture, or pedagogical example literal** | No (`1` file / local) | **Leave unlifted** | Lifting local strings destroys locality and inflates `L0` with churn |

* **Callsite Semantic Provenance (Second-Order Comprehension Payoff):**
  * **Context-free raw literals vs. closed-world callsite references:** Raw literals (`'local'`, `10000`, `'Home'`) carry only a bare value—zero domain identity, zero finite cardinality, and zero canonicality—forcing human readers and AI agents to stop and grep across files to infer meaning or valid siblings. By contrast, closed-world callsite references (`StorageScope.Local`, `HttpDefaults.TimeoutMs`, `resolveRouteLabel(RouteLabelKey.Home, t)`) embed their namespace, finite vocabulary, and single-source canonicality inline at the point of use.
  * **Human comprehension payoff:** Lower working-memory and context-switching cost during cold reads, incident triage, and code reviews—readers see the owning contract and closed domain without leaving the callsite.
  * **Agentic coding payoff:** Fewer exploratory search/read turns before the first edit and lower value-drift hallucinations, because the reference itself points to the canonical `L0` definition.

```mermaid
flowchart TD
  Start["Literal or Config Object Found"] --> Q1{"Standard platform token, UI prose, or test fixture?"}
  Q1 -->|"Yes"| Keep["Leave Unlifted (Local)"]
  Q1 -->|"No"| Q2{"Closed-world discriminant or duplicated config in >= 2 files or across boundary?"}
  Q2 -->|"No"| Keep
  Q2 -->|"Yes"| Lift["Lift to L0 (as const + guard + Record) via L0 -> L1 -> L2 sweep"]
```

* **Concrete `L0` Pattern (Frozen `as const` Enum-Object + 1-Line Guard + Exhaustive `Record`):**

```ts
// L0: Pure, zero-dependency contract (never imports L1 or L2)
export const CircuitState = Object.freeze({
  Closed: 'CLOSED',
  Open: 'OPEN',
  HalfOpen: 'HALF_OPEN',
} as const);

export type CircuitStateKey = (typeof CircuitState)[keyof typeof CircuitState];

const CIRCUIT_STATES: ReadonlySet<string> = new Set(Object.values(CircuitState));

// 1-line boundary guard for untrusted wire/storage input
export const isCircuitState = (value: string): value is CircuitStateKey =>
  CIRCUIT_STATES.has(value);

// L1/L2: Exhaustive Record<ClosedKey, V> prevents missing-branch bugs at compile time
export const CIRCUIT_ALLOWS_TRAFFIC: Readonly<Record<CircuitStateKey, boolean>> = Object.freeze({
  [CircuitState.Closed]: true,
  [CircuitState.Open]: false,
  [CircuitState.HalfOpen]: true,
});
```

### 0.3 Map–Reduce Convergence & Conway's Law Seam Discipline

* **Plain-Word Definition:** *(Colloquially: "splitting a large refactor across parallel workers prevents merge conflicts, but each worker only sees its own slice—so duplicates and drift always hide along the seams until one final whole-repo pass cleans them up.")*
* **Conway's Law Applied to Parallelized Transformations:** **Conway's Law** states that systems mirror the communication boundaries of the teams that build them; the **Inverse Conway Maneuver** deliberately shapes boundaries to match the desired architecture. When a large-scale codebase transformation (e.g., lifting shared constants, enforcing type contracts, or migrating APIs) is sharded across `k` parallel Map workers `M_1, ..., M_k` with **disjoint write sets** (`W_i ∩ W_j = ∅` for `i ≠ j` — *Read aloud: "the write set of shard i and shard j have an empty intersection whenever i is not equal to j"*), git merge conflicts vanish—but **shard boundaries become Conway seams** where global invariants fail to converge:
  * **Cross-Seam `1+1` Duplicates:** Worker `M_1` and Worker `M_2` each see `1` local occurrence of a helper or literal in their own shard (below a `>= 2` deduplication threshold), so neither lifts it—leaving `1 + 1 = 2` unmerged copies across the seam.
  * **Excluded Pockets:** Files omitted from every shard's write set (e.g., shared fixtures, build configs, or cross-cutting adapters) remain unmigrated even when all `k` shards report `100%` local completion.
  * **Heterogeneous-Lens Residuals:** If `M_1` and `M_2` run against slightly different linter versions, rule manifests, or context snapshots, each shard converges to a different local fixed point, leaving schema or style drift at every boundary.
* **Mandatory Whole-Graph Reduce Sweep (`R`) & Uniform-Lens Pin:** Disjoint Map sharding only guarantees *conflict-free parallelism*, not *global invariant convergence*. Closed-world convergence requires a two-phase **Map–Reduce** pipeline:
  1. **Map Phase (`M_1, ..., M_k`):** Partition the repository into disjoint write sets under a **Uniform-Lens Pin**—every worker executes with the exact same rule manifest, static-analysis scanner, and context cohort.
  2. **Reduce Phase (`R`):** After merging all Map outputs, run a single **whole-graph Reduce sweep (`R`)** over the unified state (`S_final = R(M_1(S_1) ∪ ... ∪ M_k(S_k))` — *Read aloud: "the final state equals the Reduce pass applied to the union of all merged Map shard outputs"*). `R` resolves cross-seam `1+1` duplicates, sweeps excluded pockets, and verifies global acyclicity (`L0 -> L1 -> L2`) before closing the migration.
* **Quantitative Contrast (`k = 4` Shards, `100` Modules):** In a `100`-module migration split across `k = 4` disjoint `25`-module shards, Map parallelism cuts wall-clock execution time by `~4x`, yet typically leaves `5%–15%` of cross-boundary duplicates and excluded-pocket residuals unresolved. Adding `1` whole-graph Reduce sweep (`R`) adds only `~10%–15%` total time while raising invariant convergence from `~85%–95%` to `100%`.

```mermaid
flowchart LR
  Pin["Uniform-Lens Pin (Same Rules + Scanner + Context)"] --> M1["Map M_1 (Disjoint Write Set W_1)"]
  Pin --> Mk["Map M_k (Disjoint Write Set W_k)"]
  M1 -->|"Cross-Seam 1+1 and Excluded Pockets Remain"| Merge["Merged State (Union of Shards)"]
  Mk -->|"Cross-Seam 1+1 and Excluded Pockets Remain"| Merge
  Merge --> Reduce["Whole-Graph Reduce Sweep R"]
  Reduce --> Done["100% Closed-World Convergence"]
```

### 0.4 Coupled Error-Code Registries (Zero Status/Message Drift)

* **Plain-Word Definition:** *(Colloquially: "never split an error's ID, HTTP/exit status, and message template across three separate files—lock them together in one frozen dictionary row.")*
* **Problem-First Motivation (The Decoupled Switch Trap):** When error codes live in an `L0` enum, HTTP or CLI exit statuses live in a `switch` inside `L2` route handlers, and human-readable messages live in scattered `throw new Error(...)` strings, every new failure mode creates a silent drift surface. A handler can easily emit HTTP `500` with a `"Not found"` message, or rename a code in one file while leaving stale copy in another.
* **Formal Invariant (Single Frozen `Record<ErrorCode, ErrorDescriptor>`):** Bind **error code**, **transport/exit status**, and **canonical message template or factory** inside a single frozen `Record<ErrorCode, ErrorDescriptor>` registry at `L0` (`Object.freeze`). Call sites pass only the `ErrorCode` and typed context parameters—never raw status codes or ad-hoc message strings.
* **Quantitative Contrast (`N = 40` Error Codes, `M = 4` Consumers):** Splitting status mapping and message formatting across `4` consumers (REST handler, CLI runner, background worker, audit logger) creates `N * M = 160` manual synchronization points (`O(N * M)` drift surface). Consolidating into one exhaustive `Record<ErrorCode, ErrorDescriptor>` reduces synchronization to `N = 40` co-located rows (`O(N)`) enforced at compile time by TypeScript's exhaustive `Record` check—yielding `0` status/message mismatches.

```ts
// L0: Coupled Error-Code Registry — one row owns code, status, and canonical message
export const ErrorCode = Object.freeze({
  InvalidToken: 'ERR_INVALID_TOKEN',
  RateLimited: 'ERR_RATE_LIMITED',
  ResourceConflict: 'ERR_RESOURCE_CONFLICT',
} as const);

export type ErrorCodeKey = (typeof ErrorCode)[keyof typeof ErrorCode];

export interface ErrorDescriptor {
  readonly httpStatus: number;
  readonly exitCode: number;
  readonly formatMessage: (detail?: string) => string;
}

export const ERROR_REGISTRY: Readonly<Record<ErrorCodeKey, ErrorDescriptor>> = Object.freeze({
  [ErrorCode.InvalidToken]: Object.freeze({
    httpStatus: 401,
    exitCode: 2,
    formatMessage: (detail = 'expired or malformed') => `Authentication token invalid (${detail}).`,
  }),
  [ErrorCode.RateLimited]: Object.freeze({
    httpStatus: 429,
    exitCode: 3,
    formatMessage: (detail = 'retry later') => `Rate limit exceeded (${detail}).`,
  }),
  [ErrorCode.ResourceConflict]: Object.freeze({
    httpStatus: 409,
    exitCode: 4,
    formatMessage: (detail = 'stale version') => `Optimistic concurrency conflict (${detail}).`,
  }),
});
```

### 0.5 Stateless Regex Constants & `lastIndex` Mutation Hazards

* **Plain-Word Definition:** *(Colloquially: "name your domain regexes once, and never put `/g` or `/y` on a shared module-level regex because JavaScript mutates its cursor position on every call.")*
* **Problem-First Motivation (Why Shared `/g` and `/y` Regexes Cause Heisenbugs):**
  * **Inline regex duplication:** Scattering raw literals like `/^[a-z0-9][a-z0-9-]{1,62}$/` across multiple validators invites silent rule drift when one copy is patched and another is missed.
  * **Stateful `lastIndex` mutation:** In JavaScript/TypeScript, a `RegExp` compiled with the global (`/g`) or sticky (`/y`) flag is **mutable state**. Calling `.test()` or `.exec()` advances `regex.lastIndex` to the end of the match; the next call on a *completely different string* starts searching from that stale `lastIndex` instead of index `0`, producing alternating `true` / `false` failures on identical valid inputs.
* **Formal Design Rules (Stateless Constants + Scoped Iteration):**
  1. **Named Stateless Domain Constants:** Lift shared validation patterns to frozen/const `L0` constants **without** `/g` or `/y` flags (e.g., `SLUG_PATTERN = /^[a-z0-9-]+$/`). Stateless `.test()` calls are pure and re-entrant.
  2. **Scoped Fresh Instances for Global Iteration:** When global matching or tokenization is required, never share a `/g` literal at module scope. Store the stateless base pattern and construct a fresh `new RegExp(TOKEN_PATTERN.source, 'g')` (or use `str.matchAll(new RegExp(TOKEN_PATTERN.source, 'g'))`) inside the function body so no `lastIndex` state escapes the call.
* **Quantitative Contrast (Sequential Validation Failure Rate):** A module-scoped `/^[a-z]+$/g` validator tested against a stream of `1,000` valid lowercase tokens fails on **~50% (`500` of `1,000`)** of calls because every odd call advances `lastIndex` past `0` and every even call fails and resets `lastIndex` back to `0`. Removing `/g` restores **`100%` (`1,000` of `1,000`)** deterministic accuracy with zero allocation overhead.

```ts
// Anti-pattern: shared /g RegExp mutates lastIndex across calls
const UNSAFE_ID_RE = /^[a-z0-9-]+$/g;
UNSAFE_ID_RE.test('node-1'); // true  (lastIndex becomes 6)
UNSAFE_ID_RE.test('node-2'); // false (starts at index 6 -> silent bug!)

// Safe L0 pattern: stateless constant (no /g or /y) + scoped fresh instance when iterating
export const RESOURCE_ID_PATTERN = /^[a-z0-9][a-z0-9-]{1,62}$/;
export const TOKEN_SOURCE_PATTERN = /[a-z0-9-]+/;

export const isValidResourceId = (id: string): boolean => RESOURCE_ID_PATTERN.test(id);

export const extractTokens = (input: string): string[] =>
  Array.from(input.matchAll(new RegExp(TOKEN_SOURCE_PATTERN.source, 'g')), (m) => m[0]);
```

---

## 16-Week Roadmap at a Glance

| Phase | Weeks | Focus Area | Concrete Output |
| :--- | :---: | :--- | :--- |
| **Pillar 1** | 1–5 | Distributed Systems Foundations (failures, consistency, idempotency, storage, coordination) | **Lab 1:** Idempotent API + optimistic locking + jittered retry & load shedding |
| **Pillar 2** | 6–9 | API, Contract & Edge-Routing Architecture (REST/gRPC/GraphQL, schema evolution, CDN/Edge, BFFs) | **Lab 2:** Resilient Living-Room BFF with timeout budgets, partial degradation & ETag caching |
| **Pillar 3** | 10–13 | Observability, QoE Telemetry Pipelines & SLOs (RED/USE, p99 histograms, OpenTelemetry, streaming QoE) | **Lab 3:** Streaming QoE telemetry ingestor + DuckDB/SQLite p95/p99 rollup + regression detector |
| **Pillar 4** | 14–16 | Principal RFCs, Capacity Math & L7 System Design Drills | **3 Written Principal RFCs** + back-of-the-envelope drills |

---

## Pillar 1: Distributed Systems Foundations (Weeks 1–5)

A Staff client engineer focuses on keeping *one client* correct under bad network/hardware. A Principal systems engineer focuses on keeping **millions of clients + dozens of services stable under partial failure**.

### 1.1 Failure Modes, Timeouts, Retries & Load Shedding
**Core Invariant:** *In a distributed system, a timeout does NOT mean the operation failed—it means the outcome is unknown.*

| Mechanism | What Breaks Without It | Principal Design Rule |
| :--- | :--- | :--- |
| **Bounded Timeouts** | Threads/sockets pile up waiting on a hung dependency → cascading outage | Every outbound call has an explicit connect + read timeout; propagate a shrinking **deadline budget** end-to-end. |
| **Exponential Backoff + Full Jitter** | Synchronized retries from 2M Smart TVs after a 5-second blip create a **thundering herd / retry storm** that keeps the service dead forever | Wait `random(0, min(cap, base * 2^attempt))`. Cap retry attempts (`≤ 3`) and add a **client retry budget** (e.g., max 10% of total requests may be retries). |
| **Circuit Breaker** | Failing downstream service eats every worker thread in the caller | Track rolling error rate; trip **Open** (fast-fail with fallback/cached data) → probe in **Half-Open** → restore **Closed**. |
| **Bulkheads** | A slow Recommendations API starves the connection pool needed by Auth/Playback | Isolate thread pools, HTTP connection pools, and queues by criticality tier (Tier 0: Auth/DRM/Playback; Tier 2: Recommendations/Badges). |
| **Load Shedding** | Queue grows unboundedly → latency hits 30s → every request times out (0% useful throughput) | Reject excess low-priority requests immediately with `429` / `503` (LIFO queue or token bucket) so Tier-0 traffic stays fast. |

**Direct Streaming Tie-In (Naive vs. Optimal Contrast):** During a `20,000 QPS` premiere spike, if Playhead Sync (`playhead_update_period_ms: 30000`) slows from `50ms` to `5s`, unthrottled naive retries (`3` retries per timeout) multiply load **4×** (`20,000 QPS → 80,000 QPS`), collapsing the shared DRM/Auth pool to `0%` useful throughput. Adding a **10% client retry budget** (`<= 22,000 QPS` total) + **full jitter** (`random(0, min(cap, base * 2^attempt))`, *Read aloud: "pick a uniform random delay between 0 and the smaller of the cap or base times 2 to the attempt power"*) + **bulkhead isolation** keeps Tier-0 DRM/Playback at `99.9%+` success.

### 1.2 Idempotency, Delivery Guarantees & Consistency Models
**Core Invariant:** *True "exactly-once delivery" over an unreliable network does not exist; you achieve **exactly-once effects** via `at-least-once delivery + idempotent processing`.*

* **Idempotency Keys:** Client generates a UUID (`Idempotency-Key: <uuid>`) per logical write (e.g., account creation, entitlement grant, payment). Server stores `(idempotency_key, request_hash, response_payload, status)` in an atomic DB transaction alongside the mutation; duplicate retries return the cached response without double-applying the write.
* **Optimistic Concurrency Control (OCC):** Every mutable record carries a monotonically increasing `version` (or HTTP `ETag`). Writes execute `UPDATE ... SET ..., version = version + 1 WHERE id = ? AND version = ?` (or HTTP `If-Match: "v12"`). Zero rows updated → `409 Conflict` / `412 Precondition Failed` → client reloads and reconciles.
* **Consistency Ladder (Know When Each Is Required):**
  1. **Linearizable (Strong):** Entitlement revocation, billing/subscriptions, unique username/email registration, distributed locks.
  2. **Read-Your-Writes (Session Consistency):** User adds anime to Watchlist or updates Profile → route that user's reads to the primary (or pin a minimum replication LSN/timestamp) for ~5 seconds so they never see their own edit vanish.
  3. **Eventual Consistency:** Catalog metadata, view counts, recommendations, search indexes.
* **PACELC Theorem** *(better than CAP)*: If there is a **P**artition, trade off **A**vailability vs. **C**onsistency; **E**lse (normal operation—99.99% of the time), trade off **L**atency vs. **C**onsistency.

### 1.3 Storage Engines, Partitioning & Hot-Key Defense
| Storage Structure | Best At | Cost / Trade-Off | Examples |
| :--- | :--- | :--- | :--- |
| **B-Tree** | Fast predictable point reads & range scans; in-place page updates | Higher write amplification on random writes; page splits | PostgreSQL, MySQL (InnoDB) |
| **LSM-Tree** | Massive sequential write throughput (append memtable → immutable SSTables → compaction) | Read amplification (mitigated by Bloom filters) & compaction I/O spikes | RocksDB, Cassandra, DynamoDB internals, ClickHouse |

* **Partitioning & Hot Keys:** Consistent hashing distributes keys evenly across shards, **except** when one key gets `100×` traffic (e.g., a hyped live simulcast premiere drop).
  * **Naive vs. Optimal Contrast:** Without protection, `10,000` concurrent cache misses for Episode 1 stampede the primary database with `10,000` identical queries (`~100%` CPU saturation). With **request coalescing (`singleflight`)** at the origin, those `10,000` in-flight callers share **1** database read (`10,000×` DB load reduction). Pair this with **(1)** CDN edge caching for read-heavy hot keys and **(2)** **write sharding / key salting** (`episode_id#0..9`) for hot write counters, aggregated asynchronously on read.

### 1.4 Coordination & Ordering (The 3 Things to Know Cold)
1. **Quorum Consensus (Raft/Paxos):** Requires `⌊N/2⌋ + 1` nodes *(Read aloud: "floor of N divided by 2, plus 1 — the smallest strict majority")*; `3` nodes tolerate `1` failure and `5` nodes tolerate `2`. Never run an even-numbered consensus cluster (`4` nodes still only tolerate `1` failure because `⌊4/2⌋ + 1 = 3`).
2. **Fencing Tokens (Preventing Zombie Writes):** A client holding a lease/lock can pause (GC freeze / network stall) while its lease expires and a new leader takes over. The lock service must issue a strictly increasing **fencing token** (`epoch = 34`); storage rejects any write with `epoch < current_epoch`.
3. **Wall Clocks Lie:** Never rely on `Date.now()` across different machines for strict causal ordering (NTP jumps backward/forward). Use DB sequences, Raft log indexes, or monotonic logical clocks.

### Lab 1 (Hands-On Build — 3–4 Hours)
Build a small TypeScript/Node (or Python/FastAPI) **"Watchlist & Entitlement Write Service"** backed by SQLite/Postgres with:
1. `POST /entitlements` enforcing atomic `Idempotency-Key` deduplication (returning identical responses on replay, `422` if the same key is reused with a different payload).
2. `PATCH /watchlist/:id` enforcing HTTP `ETag` / `If-Match` optimistic locking (`412 Precondition Failed` on stale concurrent updates).
3. A client wrapper implementing **exponential backoff + full jitter**, a **per-route timeout**, and a **max 10% retry budget**.
4. Automated concurrency tests firing 50 parallel duplicate/conflicting requests and asserting zero lost updates or double writes.

---

## Pillar 2: API, Contract & Edge-Routing Architecture (Weeks 6–9)

### 2.1 API Paradigm Trade-Off Matrix
| Style | Strengths | Hidden Traps at Scale | Best Use |
| :--- | :--- | :--- | :--- |
| **REST + HTTP Semantics** | Native CDN caching (`Cache-Control`, `ETag`, `304`), universal tooling, clear resource boundaries | Over-/under-fetching across diverse clients (Web vs. Smart TV vs. Mobile) | Public/edge-cacheable catalog, playback config, CDN-backed APIs |
| **GraphQL** | Client-driven field selection, typed schema, strong frontend DX | Breaks standard HTTP/CDN caching (`POST`), N+1 resolver explosions, unbounded query depth DoS (requires **Persisted Queries** + depth/cost limits) | Internal/authenticated BFFs with many heterogeneous UI surfaces |
| **gRPC / Protobuf** | Strict binary contracts, low CPU/bandwidth, native streaming & **deadline propagation** | Poor direct browser/Smart TV support without gRPC-Web proxy | Internal service-to-service communication behind the BFF |

### 2.2 Schema Evolution for Long-Lived Clients (Smart TV Reality)
Unlike a website where all users run today's JS bundle, **embedded Smart TV apps stay in the wild for 2–5 years** (OEM app-store certification delays, frozen firmware).
* **Golden Rules of Zero-Breakage Evolution:**
  1. **Additive-only changes:** Never rename, delete, or change the type of an existing field in place. Add `new_field`, backfill, migrate clients, deprecate `old_field` only after telemetry confirms `0%` active usage.
  2. **Tolerant Reader Pattern:** Clients must ignore unknown JSON fields and handle missing optional fields + unknown enum values with safe defaults (never `switch` without a `default` branch).
  3. **Expand-and-Contract DB Migrations:** (1) Add new column/table → (2) Dual-write old + new → (3) Backfill historical rows → (4) Switch reads to new → (5) Drop old column in a *later* release.
  4. **Consumer-Driven Contract Testing (`Pact` / OpenAPI Diff):** CI fails automatically if a backend PR breaks a field an active TV client version still consumes.

### 2.3 Edge & CDN Architecture (Extending Your S3/CloudFront Work)
* **Cache-Key Hygiene:** Every extra header or query parameter in a CDN cache key fragments the cache hit ratio (CHR). Normalize query parameters, strip tracking params (`utm_*`), and **never** put user auth tokens or `Vary: *` into shared cache keys.
* **Origin Shield:** Add a centralized regional cache layer between 400+ edge PoPs and your S3/API origin so a cache miss across 50 PoPs collapses into **1** origin fetch instead of 50.
* **Cache-Control Directives to Know Cold:**
  * Immutable hashed assets (`app.8f3a2c.js`): `Cache-Control: public, max-age=31536000, immutable`
  * SPA entrypoints (`index.html`, `version.json`): `Cache-Control: public, max-age=60, stale-while-revalidate=300, stale-if-error=86400` *(serves cached page instantly while refreshing in the background, and survives origin outages for 24h!)*
  * Authenticated user data: `Cache-Control: private, no-store`
* **Signed URLs vs. Signed Cookies for Video Streaming:**
  * Signed URLs work for single files, **not** HLS/DASH streaming (a 24-minute episode has ~360–720 media segments!).
  * **Signed Cookies** (CloudFront/Fastly) authorize a client for an entire path prefix (`/streams/ep123/*`) in one token while keeping the segment URLs identical across all users so CDN cache hit ratio stays **>98%**.
* **Edge Compute (CloudFront Functions / Cloudflare Workers):** Run sub-millisecond routing logic at the edge—canary percentage routing (reading `version.json` / cookie buckets), geo-licensing enforcement, device-class routing, and bot/rate-limit filtering before requests ever hit your origin.
* **Why Enterprise Build-Once SPA + Native AWS PR Previews Matters at L6/L7:** Off-the-shelf SaaS (Vercel/Netlify) solves PR previews for simple root-domain startups, but regulated enterprises (FinTech, HealthTech/Biotech) and multi-OEM streaming orgs running inside strict AWS/GCP VPCs and subpath mounts need **Vercel-grade DX and immutable build-once artifact promotion natively on S3/CloudFront/CDN**—combining runtime `__webpack_public_path__` / `baseName` decoupling with split CDN cache policies, S3 versioning, and edge routing.

### 2.4 Resilient BFF (Backend-for-Frontend) & Distinguishable Error Contracts
A Principal BFF owns **partial degradation** and **structured error contracts**, not just JSON reshaping:
* **Partial Degradation:** Suppose `GET /tv/home` calls 4 downstream services: `Catalog` (120ms budget), `ContinueWatching` (150ms), `Recommendations` (200ms), `PromoHero` (100ms). Run independent calls in parallel with per-dependency timeouts (`Promise.allSettled` + `AbortSignal.timeout`). If `Recommendations` times out, return `200 OK` with `Catalog` + `ContinueWatching` + a `degradedSections: ['recommendations']` flag—**never fail the entire Smart TV Home screen because one non-critical service hiccuped.**
* **Distinguishable Error Taxonomy (`RFC 9457` Problem Details — Connecting Client UX to Backend Telemetry):** Extend your Smart TV distinguishable-error architecture across the full stack so every API error carries a stable machine-readable `code` (e.g., `AUTH_SESSION_EXPIRED`, `DRM_LICENSE_UNAVAILABLE`, `ENTITLEMENT_REQUIRED`, `UPSTREAM_TIMEOUT`), `retryable: boolean`, `retry_after_ms`, and `trace_id`. Clients render exact actionable states and obey retry rules without guessing, while Datadog/QoE pipelines slice `VPF` (playback failures) by exact root cause automatically.

### 2.5 Total Coupled Registries, Spans vs. Cospans & Closed-World Domain Closure
In multi-team distributed systems, outages frequently come not from bad algorithms, but from **paired lookup tables drifting out of sync**: an error code added in the domain layer without an HTTP/retry mapping in the BFF, an IAM action added without a scope, or an event schema shipped without a consumer decoder.

* **Cospan + Pullback (`A → K ← B`) — Why Independent Tables Drift:** When two teams maintain separate string-keyed maps (`Map<string, HttpStatus>` and `Map<string, RetryPolicy>`), both point *into* an open string key space `K`. Because `K` is open-world, neither table knows if the other forgot a key. Reconciling them requires a runtime or CI **pullback** (`A ×_K B` — joining matching keys and scanning `O(|A| + |B|)` for orphans), which often catches drift only *after* a production `500`.
* **Span (`A ← K → B`) + Closed-World Domain Closure — Making Drift Unrepresentable:** Invert the arrows. Define **one** closed, finite key type `K` (Closed-World Assumption: `K` is the entire universe of valid keys) and lock both tables as total functions out of `K` (`a : K → A`, `b : K → B`). Missing handlers become a **`O(1)` compile-time type error** instead of a post-deploy incident.

```mermaid
flowchart LR
  subgraph Span["Span (Total Coupled Registry): Compile-Time Closure"]
    SA["HTTP Status Table A"]
    SK["Closed Key Union K"]
    SB["Retry Policy Table B"]
    SK -->|"a : K -> A (total)"| SA
    SK -->|"b : K -> B (total)"| SB
  end

  subgraph Cospan["Cospan (Separate Maps): Runtime Pullback Needed"]
    CA["Status Map (A -> K)"]
    CK["Open String Keys K"]
    CB["Retry Map (B -> K)"]
    CA -->|"may omit keys"| CK
    CB -->|"may omit keys"| CK
  end
```

* **Cross-Domain Coupled Registry Reference:**

| Domain | Coupled Pair (`A <-> B`) | Closed Key `K` | Production Failure Eliminated |
| :--- | :--- | :--- | :--- |
| **Frontend** | `routes <-> loaders` | `RouteId` union | Blank screen when navigating to a route missing its data loader |
| **Frontend** | `nav <-> routes` | `NavItemId` / `RouteId` | Broken navigation links pointing to deleted or renamed routes |
| **Backend / Distributed** | `error codes <-> recovery/HTTP` | `DomainErrorCode` enum | Unmapped error collapsing into generic `500` or unsafe retries |
| **Backend / Distributed** | `events <-> decoders` | `EventType` tag union | Poison-pill consumer crashes on unrecognized event schemas |
| **Backend / Distributed** | `IAM actions <-> scopes` | `ActionId` enum | Privilege gaps or runtime `403`s from unmapped action permissions |
| **Databases** | `child.fk <-> parent.pk` | Referenced primary keys | Orphaned rows breaking referential integrity across services |
| **CLIs** | `subcommands <-> parsers & handlers` | `CommandName` union | Advertised CLI subcommands that fail with "command not found" |
| **State Machines** | `(state, event) <-> transition & view` | `State × Event` pairs | Stuck workflows where a valid event has no transition handler |

* **Dependent-Type Lean 4 Bridge (`(K : Type) [Fintype K] (a : K -> A) (b : K -> B)`):**
  In a dependent type system like Lean 4, locking two tables to a single finite key type `K` with `[Fintype K]` proves domain closure at type-check time—missing handlers are mathematically **unrepresentable**:

```lean
structure CoupledRegistry (K A B : Type) [Fintype K] where
  a : K → A
  b : K → B
```

  In production TypeScript/OpenAPI codebases, achieve the same invariant by generating a single closed string-literal union `K` from your contract schema and typing every downstream table as `Record<K, A>` and `Record<K, B>` (with `switch` exhaustiveness checks) instead of open `Map<string, ...>` registries.

### Lab 2 (Hands-On Build — 3–4 Hours)
Build a TypeScript **Smart TV Home BFF** (`GET /v1/tv/home`) with:
1. Parallel fan-out to 3 mocked downstream services (injecting artificial latency/500s on one).
2. Strict per-service `AbortController` timeout budgets + **partial degradation** returning `200 OK` with `X-Degraded-Dependencies` header.
3. Strong `ETag` generation + `If-None-Match` → `304 Not Modified` + `Cache-Control: public, max-age=30, stale-while-revalidate=120`.
4. An automated **OpenAPI backward-compatibility check** proving additive changes pass and breaking field removals fail CI.

---

## Pillar 3: Observability, QoE Telemetry Pipelines & SLOs (Weeks 10–13)

This is one of the highest-leverage Principal differentiators—especially in streaming and platform engineering—because **whoever owns the telemetry owns the truth of whether architecture works**.

### 3.1 The Three Pillars & Why Averages Lie
* **Metrics (Aggregated Time Series):**
  * **RED** (for services/APIs): **R**ate (req/s), **E**rrors (5xx/4xx %), **D**uration (**p50, p95, p99**).
  * **USE** (for infra resources): **U**tilization, **S**aturation (queue depth), **E**rrors.
  * **Why p95/p99 beats averages:** If `95%` of TVs load in `200ms` and `5%` (every constrained OEM Smart TV!) hang for `12,000ms`, the mean is `790ms` (looks "fine"!), while **p95 = 12,000ms** immediately exposes the broken cohort.
* **Distributed Tracing (OpenTelemetry):**
  * Inject W3C `traceparent` header at the client (`TV App → CloudFront → BFF → Auth/DRM → DB`). Sample 100% of error/slow traces (**tail-based sampling**) and 1–5% of healthy traces so storage costs stay low while every failure is inspectable end-to-end.
* **Structured Logs / Wide Events:**
  * Emit one rich JSON event per request/session (containing `trace_id`, `device_os`, `os_version`, `app_version`, `cdn_pop`, `isp`, `drm_type`, `error_code`, `latency_ms`) instead of 30 scattered `console.log` strings.
* **High-Cardinality Trap:**
  * Never put unbounded values (`user_id`, `session_id`, `video_id`) as tags in a traditional metrics TSDB (Datadog/Prometheus)—`10M users × 50 metrics` creates a cardinality explosion that blows up RAM and monthly bills. Keep metrics low-cardinality (`device_os`, `app_version`, `region`, `status_class`); put high-cardinality fields in **wide event logs / traces / columnar analytics (ClickHouse, BigQuery, S3 Parquet)**.

### 3.2 Streaming QoE (Quality of Experience) Telemetry Pipeline
Every Principal Streaming Engineer (Netflix, Tubi, Roku, Mux, Prime Video) speaks fluent QoE:

| Metric | Definition | Why Executives Care |
| :--- | :--- | :--- |
| **VST / TTFF** | Time from pressing Play → first rendered video frame | Strongest predictor of viewer abandonment |
| **EBVS** | % of play attempts where user exits *before* first frame renders | Directly correlates with DRM handshake / `dash.js` startup latency (your Widevine `serverCertificate` work!) |
| **Rebuffer Ratio** | `total_rebuffer_time / (total_watch_time + total_rebuffer_time)` *(Read aloud: "rebuffer seconds divided by total session seconds")* | Directly drives subscriber churn (your `dash.js` ABR/buffer tuning!) |
| **VPF (Playback Failure Rate)** | `%` of sessions terminating in fatal playback/DRM error | Catches OEM regressions (like a constrained OEM Smart TV DRM cert failure!) in minutes |
| **ABR Downshift / Avg Bitrate** | Average rendered bitrate & quality oscillation frequency | Measures bandwidth-efficiency vs. stability trade-off |

**Reference Telemetry Ingestion Architecture (20M Devices):**

```mermaid
flowchart LR
  TV["Smart TV Client (10-30s batches + sendBeacon)"] --> Edge["Edge Collector (202 Accepted + Schema Check)"]
  Edge --> Stream["Durable Stream (Kafka or Kinesis by session_id)"]
  Stream --> RT["Real-Time Path (1-min Sliding Windows)"]
  Stream --> AN["Analytical Path (S3 Parquet or ClickHouse)"]
  RT --> Alert["Burn-Rate Alert (Catches OEM Regression in under 5m)"]
  AN --> Exp["High-Cardinality Drill-Down and A/B Experiments"]
```

### 3.3 SLIs, SLOs & Multi-Window Burn-Rate Alerts
* **SLI (Indicator):** Exact ratio measured — e.g., `(good playback starts < 2.5s) / (total playback attempts)`.
* **SLO (Objective):** Target over rolling window — e.g., **`99.5%` over 30 days** → **Error Budget = `0.5%`** (`~216 minutes` of total outage equivalent per month, or `0.5%` failed starts).
* **Error Budget Policy:** Budget healthy → ship features fast. Budget exhausted → freeze non-reliability launches and fix reliability/tech debt (gives you an **objective, non-political lever** against unrealistic PM deadlines!).
* **Burn-Rate Alerting (Naive vs. Optimal Contrast):** A naive `> 1% error` 1-minute threshold fires false-positive pages at 3 AM on every transient blip. **Multi-window burn-rate alerting** pages only when a **14.4× fast burn** (`error_rate = 14.4 × 0.5% = 7.2%` over *both* `1h` and `5m`, *Read aloud: "14.4 times the allowed 0.5% error rate equals 7.2% errors, consuming 2% of a 30-day 720-hour budget in just 1 hour: 14.4 / 720 = 2%"*) threatens the monthly SLO.

### Lab 3 (Hands-On Build — 4–5 Hours)
Build a mini **QoE Telemetry Pipeline & Regression Detector** (Node/TS or Python + DuckDB/SQLite):
1. Ingest batched JSON playback events (`session_id`, `device_os`, `os_version`, `app_version`, `ttff_ms`, `rebuffer_ms`, `watch_ms`, `fatal_error_code`).
2. Generate 50,000 synthetic sessions across `oem-tv-legacy`, `oem-tv-modern`, `webos-tv-legacy`, `webos-tv-modern`, `budget-tv-os`—injecting a simulated regression on `oem-tv-legacy` (`app_version: 2.1.0`) where `VPF` jumps from `0.4%` to `18%` and `p99 TTFF` doubles.
3. Write SQL/DuckDB rollup queries computing **p50/p95/p99 TTFF**, **Rebuffer Ratio**, and **VPF** sliced by `(device_os, os_version, app_version)`.
4. Write a burn-rate detector that flags the exact regressing `(device_os, app_version)` cohort automatically while ignoring normal noise.

---

## Pillar 4: Executive RFCs, Capacity Math & L7 System Design (Weeks 14–16)

### 4.1 Back-of-the-Envelope Numbers Every Principal Knows Cold

| Operation / Resource | Approximate Latency / Scale |
| :--- | :--- |
| L1 cache / Main memory (RAM) | `1 ns` / `100 ns` |
| SSD random read | `~100 µs` (`0.1 ms`) |
| Same-AZ network round trip | `~0.5 ms` |
| Cross-region US (West ↔ East) RTT | `~60–80 ms` |
| TLS + TCP handshake (new connection) | `~2–3 RTT` (`~100–250 ms` on TV Wi-Fi) |
| CDN edge hit (CloudFront/Fastly) | `~10–30 ms` |
| Indexed Postgres / DynamoDB single-key read | `~2–10 ms` |
| Single Postgres primary sustainable writes | `~5K–20K simple writes/sec` |
| Single Kafka partition throughput | `~10–50 MB/sec` (`~10K–100K msgs/sec`) |
| 1 million daily active users (DAU) × 10 req/day | `10M req/day ≈ 115 req/sec avg` (`~350–600 req/sec peak`) |
| 10 million concurrent streams × 1 beacon / 30s | `~333,000 events/sec` (`~167 MB/sec` at `500 B/event`) |

*(Shortcut: `1 day = 86,400 sec ≈ 10^5 sec` — divide daily volume by `10^5` for rough average QPS, multiply by `3–5×` for peak QPS.)*

### 4.2 Copy-Paste Principal Architecture RFC Template
Use this exact 2–4 page template at your next Staff role to earn Principal scope before writing code:
1. **Executive Summary & Business Metric:** 3 sentences tying the technical problem to dollars, churn, velocity, or reliability SLOs.
2. **Current State & Quantified Pain:** Baseline p95/p99, cost, incident count, or engineering hours wasted.
3. **Goals & Explicit Non-Goals:** Defining what you are *not* solving stops scope creep upfront.
4. **System Invariants & Failure Modes:** Exact consistency guarantees, timeout/retry/bulkhead rules, and degraded-mode behavior.
5. **Back-of-the-Envelope Capacity & Cost Model:** Peak QPS, storage/month, CDN egress, and AWS compute cost.
6. **Options Considered (Trade-Off Matrix):** Option A (do nothing / minimal), Option B (recommended), Option C (over-engineered) with objective pros/cons.
7. **Rollout, Observability & Rollback Plan:** Feature flags, canary `%`, `version.json`/metrics dashboard, exact rollback trigger.

### 4.3 Three Principal System Design Drills (Tailored to Your Spike)
Practice each in 45 minutes using the RFC structure above (write out the schemas, failure matrix, and capacity math in markdown):
1. **Drill 1 (Streaming Core):** *Design a Global Multi-OEM Smart TV Playback & Real-Time QoE Telemetry Platform supporting 20M paid subscribers and 5M concurrent streams during a major anime finale drop.* (Cover signed cookies, CDN Origin Shield, hot-key `singleflight`, playhead sync bulkheads, batched QoE beacons → Kinesis/Kafka → ClickHouse + burn-rate regression alerts.)
2. **Drill 2 (Frontend Platform / Edge):** *Design a Vercel-Grade, Build-Once Multi-Region SPA Edge Delivery & Live PR Preview Platform natively on AWS/GCP for a regulated enterprise or multi-OEM streaming org (100+ engineers, React + Vue templates, arbitrary domain/subpath mounts, immutable QA-to-Prod promotion, and sub-60-second global rollbacks).* (Extend your real CDK + CloudFront + `__webpack_public_path__` + GitHub Actions/Terraform template architecture with Cloudflare Workers/CloudFront Functions canary routing, synthetic canary probes, and automated rollback on error-rate spikes.)
3. **Drill 3 (Medicine × CS Crossover):** *Design a High-Reliability Clinical / Biomedical Data Ingestion & Audit Pipeline for multi-hospital research cohorts.* (Cover idempotent ingestion, immutable audit logs, PHI encryption/de-identification boundaries, schema versioning for clinical instruments, and deterministic reproducibility for ML/research teams.)

---

## Minimal, High-Signal Reading List (No Bloat)
Read **only these four** alongside Labs 1–3—together they cover ~90% of L7 backend/distributed breadth:
1. ***Designing Data-Intensive Applications* — Martin Kleppmann** (Focus on Ch. 3 Storage Engines, Ch. 5 Replication, Ch. 6 Partitioning, Ch. 7 Transactions, Ch. 8 The Trouble with Distributed Systems, Ch. 9 Consistency & Consensus, Ch. 11 Stream Processing).
2. **AWS Builders' Library** (free online essays by AWS Principal/Distinguished Engineers—read: *Timeouts, retries, and backoff with jitter*, *Using load shedding to avoid overload*, *Making retries safe with idempotent APIs*, and *Caching challenges and strategies*).
3. **Google SRE Book — Chapter 4 (Service Level Objectives) & SRE Workbook Chapter 5 (Alerting on SLOs)** (free online—gives you the exact math for error budgets and burn-rate alerts).
4. ***System Design Interview, Vol. 2* — Alex Xu & Sahn Lam** (specifically the chapters on *Metrics Monitoring & Alerting*, *Ad Click / Event Aggregation*, *Distributed Message Queue*, and *S3-like Object Storage*).
