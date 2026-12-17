<div align="center">

# Closing the L6 → L7 Gap: End-to-End Systems Breadth Beyond Client

[<kbd>&nbsp;Guide Hub&nbsp;</kbd>](../../README.md) [<kbd>&nbsp;16-Week Roadmap&nbsp;</kbd>](#16-week-roadmap-at-a-glance) [<kbd>&nbsp;Pillar 1: Distributed&nbsp;</kbd>](#pillar-1-distributed-systems-foundations-weeks-15) [<kbd>&nbsp;Pillar 2: APIs & Edge&nbsp;</kbd>](#pillar-2-api-contract--edge-routing-architecture-weeks-69) [<kbd>&nbsp;Pillar 3: Observability&nbsp;</kbd>](#pillar-3-observability-qoe-telemetry-pipelines--slos-weeks-1013) [<kbd>&nbsp;Pillar 4: RFCs & L7&nbsp;</kbd>](#pillar-4-executive-rfcs-capacity-math--l7-system-design-weeks-1416) [<kbd>&nbsp;Reading List&nbsp;</kbd>](#minimal-high-signal-reading-list-no-bloat)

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

**Direct Streaming Tie-In:** If a streaming service's Playhead Sync endpoint (`playhead_update_period_ms: 30000`) slows down from 50ms to 5s, naive retries from millions of TVs multiply QPS by 4× and starve the DRM license server unless playhead updates are isolated in a separate bulkhead and shed gracefully under load.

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

* **Partitioning & Hot Keys:** Consistent hashing distributes keys evenly across shards, **except** when one key gets 100× traffic (e.g., a hyped *Solo Leveling* / *One Piece* episode drop).
  * **Defenses:** (1) CDN edge caching for read-heavy hot keys; (2) **Request coalescing / `singleflight`** at the origin (10,000 simultaneous cache misses for Episode 1100 trigger **1** DB query, not 10,000); (3) **Write sharding / key salting** (`episode_id#0..9`) for hot write counters, aggregated asynchronously on read.

### 1.4 Coordination & Ordering (The 3 Things to Know Cold)
1. **Quorum Consensus (Raft/Paxos):** Requires `⌊N/2⌋ + 1` nodes (3 nodes tolerate 1 failure; 5 nodes tolerate 2). Never run an even-numbered consensus cluster (4 nodes still only tolerate 1 failure).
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
  * **Why p95/p99 beats averages:** If 95% of TVs load in `200ms` and 5% (every Samsung Tizen 3 TV!) hang for `12,000ms`, the mean is `790ms` (looks "fine"!), while **p95 = 12,000ms** immediately exposes the broken cohort.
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
| **Rebuffer Ratio** | `total_rebuffer_time / (total_watch_time + total_rebuffer_time)` | Directly drives subscriber churn (your `dash.js` ABR/buffer tuning!) |
| **VPF (Playback Failure Rate)** | % of sessions terminating in fatal playback/DRM error | Catches OEM regressions (like Tizen 3 Widevine cert failure!) in minutes |
| **ABR Downshift / Avg Bitrate** | Average rendered bitrate & quality oscillation frequency | Measures bandwidth-efficiency vs. stability trade-off |

**Reference Telemetry Ingestion Architecture (20M Devices):**
```text
Smart TV Client (batched JSON beacons every 10–30s + sendBeacon on exit)
  → Edge Collector (CloudFront + lightweight ingest service, 202 Accepted, schema validate)
  → Durable Stream (Kafka / AWS Kinesis, partitioned by session_id for ordering)
  ├─→ Real-Time Path (Flink / Lambda): 1-min sliding windows by (device_os, app_version, cdn_pop)
  │     → Alerts if VPF or p99 TTFF breaches burn-rate threshold (catches Tizen 3 bug in <5 min)
  └─→ Analytical Path (Firehose → S3 Parquet / ClickHouse / BigQuery):
        → High-cardinality drill-down, A/B player config experiments (e.g., oldDeviceSettings vs default)
```

### 3.3 SLIs, SLOs & Multi-Window Burn-Rate Alerts
* **SLI (Indicator):** Exact ratio measured — e.g., `(good playback starts < 2.5s) / (total playback attempts)`.
* **SLO (Objective):** Target over rolling window — e.g., **`99.5%` over 30 days** → **Error Budget = `0.5%`** (`~216 minutes` of total outage equivalent per month, or `0.5%` failed starts).
* **Error Budget Policy:** Budget healthy → ship features fast. Budget exhausted → freeze non-reliability launches and fix reliability/tech debt (gives you an **objective, non-political lever** against unrealistic PM deadlines!).
* **Burn-Rate Alerting:** Instead of paging at 3 AM whenever error rate blips for 1 minute, page only when a **fast burn** (e.g., 14.4× budget burn over 1h AND 5m) will consume 2% of the monthly budget in 1 hour.

### Lab 3 (Hands-On Build — 4–5 Hours)
Build a mini **QoE Telemetry Pipeline & Regression Detector** (Node/TS or Python + DuckDB/SQLite):
1. Ingest batched JSON playback events (`session_id`, `device_os`, `os_version`, `app_version`, `ttff_ms`, `rebuffer_ms`, `watch_ms`, `fatal_error_code`).
2. Generate 50,000 synthetic sessions across `webos-4`, `webos-6`, `tizen-3`, `tizen-6`, `hisense-vidaa`—injecting a simulated regression on `tizen-3` (`app_version: 2.1.0`) where `VPF` jumps from `0.4%` to `18%` and `p99 TTFF` doubles.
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
