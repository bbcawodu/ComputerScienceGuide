# Closing the L6 → L7 Gap: Executive RFCs & Business-Quantified Architecture (From First Principles)

**Purpose:** Teach Principal-level (L7) technical writing, economic translation, and written decision-making from first principles—specifically structured for an evidence-first, literal, zero-fluff engineering style.

**Why Your Thinking Style Is an Advantage Here:**
At L7, the best RFCs are **not** charismatic speeches or office politics. They are **falsifiable capital-allocation proofs**: clear baseline facts, explicit trade-off matrices, honest risk math, and verifiable success criteria. Literal precision and refusal to hand-wave are superpowers once you translate engineering mechanisms into executive units.

---

## 1. First Principles: What an Executive RFC Actually Is

### The Core Disconnect
Engineers and executives optimize different objective functions:
* **Engineers speak in mechanisms:** *"Decouple Webpack `PUBLIC_URL`, extract shared npm packages, tune `dash.js` buffer pruning, add S3 PR previews."*
* **VPs & CTOs allocate scarce capital:** Every approval spends `Engineering Headcount × Time + Infra OpEx + Opportunity Cost` (what you *don't* build instead).

When an engineer pitches a mechanism without translating it into executive units, the VP hears **"unbounded cost with vague benefit"**—and defaults to **No** (or overrides it for whoever promises a loud feature date).

### The Fundamental Business Equation
Every engineering initiative in any for-profit company—whether streaming, SaaS, FinTech, or biotech—maps to **at least one of four measurable levers**:

$$\text{Expected Net Value} = \Delta\text{Revenue/Retention} + \Delta\text{Cost Saved} + \Delta\text{Velocity Reclaimed} + \Delta\text{Risk Avoided} - \text{Total Cost}$$

If you cannot quantify at least one term on the right-hand side (even as a conservative order-of-magnitude range), the RFC is not ready for an executive.

---

## 2. The Four Translation Equations (Mechanism → Dollars & Risk)

Use conservative numbers. Executives trust a **conservative estimate they can verify in 10 seconds** (`"even if we only save 2 hrs/week..."`) far more than an inflated hockey-stick projection.

### Equation 1: Developer Friction → Reclaimed Headcount (`FTEs` & `$`)
$$\text{Annual Friction Cost} = N_{\text{engineers}} \times H_{\text{wasted/wk}} \times 50\text{ wks} \times \$150/\text{hr}_{\text{loaded}}$$

*(Note: A fully loaded US Senior/Staff engineer—salary + benefits + payroll tax + overhead—costs roughly `$250K–$350K/yr`, or `~$125–$175/hr`.)*

* **Worked Example (Build-Once SPA + Automated Live PR Previews):**
  * **Baseline friction:** 15 engineers + 5 QA spend conservatively `3 hrs/week` fighting shared staging environments, waiting on environment-specific rebuilds, or pulling branches locally to verify UI changes.
  * **Annual waste:** `20 × 3 × 50 = 3,000 hrs/yr ≈ 1.5 FTE-years ≈ $375K–$450K/yr`.
  * **Investment:** 1 Staff Engineer for 2 weeks (`~$15K` loaded) + `~$150/mo` S3/CloudFront preview hosting (`$1.8K/yr`).
  * **Executive punchline:** **~22× first-year ROI** and **~1.5 FTEs of reclaimed delivery capacity** without hiring.

### Equation 2: Playback / Product Reliability → Protected ARR (Retention Math)
$$\text{Protected ARR} = N_{\text{affected users}} \times \Delta\text{Churn Rate} \times \text{ARPU}_{\text{annual}}$$

* **Worked Example (`dash.js` Legacy TV Tuning + Tizen 3 Widevine Fix):**
  * **Baseline cohort:** Suppose legacy TVs represent `8%` of `20M` paid subscribers (`1.6M` subscribers) at `$10/mo` (`$120/yr` ARPU).
  * **Conservative churn impact:** If eliminating playback failures and rebuffer stalls saves just **`0.5%`** of that cohort from canceling over a year (`8,000` retained subscribers):
  * **Protected ARR:** `8,000 × $120/yr = $960,000/yr` protected from a ~2-week engineering fix.
  * *(Notice you don't need exact internal finance data to frame this—state your assumption explicitly: "Assuming $10/mo ARPU and a conservative 0.5% churn reduction on affected devices..." Executives will either plug in their exact churn coefficient or immediately agree the ROI is huge.)*

### Equation 3: Infrastructure / CDN / Cloud Optimization → Direct OpEx
$$\text{Annual OpEx Saved} = (\text{Old Unit Cost} - \text{New Unit Cost}) \times \text{Annual Volume}$$

* **Worked Example (CDN Cache-Hit Ratio & Origin Shield):**
  * Raising CDN Cache-Hit Ratio from `90%` to `98%` cuts origin traffic by **5×** (`10%` miss rate → `2%` miss rate), reducing S3/origin egress bills and origin compute autoscaling headroom by up to `80%`.

### Equation 4: Schedule / Scope Risk → Expected Failure Cost *(The Anti-Crunch Memo)*
Never argue *"this deadline is unfair / impossible"* in isolation. Quantify the **expected cost of each option**:
$$\text{Expected Cost of Crunch} = P(\text{P0 Outage/Cert Failure}) \times \text{Cost of Delay} + P(\text{Engineer Attrition}) \times \$200\text{K}$$

* Replacing one experienced Staff Engineer costs `$150K–$250K+` in recruiting, ramp-up time, and lost institutional knowledge—meaning "free" 70-hour weeks are actually the **most expensive** way to hit a date.

---

## 3. First-Principles Anatomy of a 3-Page Principal RFC

A Principal RFC must be **readable in 10 minutes** (2–4 pages max; put raw logs/benchmarks in an Appendix). Every section has one strict job:

| # | Section | Target Length | Job It Must Do |
| :-: | :--- | :---: | :--- |
| **1** | **Header & BLUF (Executive Summary)** | 4–6 lines | State status, owner, approvers, problem, recommended option, cost, business return, and **exact decision needed by Date X**. |
| **2** | **Quantified Baseline (Facts Only)** | 1 short paragraph / table | Objective baseline metrics (p95/p99, ticket points, hours lost, failure rate, AWS cost). Zero adjectives or blame. |
| **3** | **Goals & Explicit Non-Goals** | 4–6 bullets | Lock boundaries upfront so scope creep can't hijack the project later. |
| **4** | **Architecture & Invariants** | ½ – 1 page | Concrete interfaces, data flow, failure modes, security/compatibility guarantees. |
| **5** | **Options & Trade-Off Matrix** | ½ page table | **Always ≥ 3 options:** Option 0 (*Do Nothing*), Option 1 (*Recommended*), Option 2 (*Heavy/Alternative*). Executives reject ultimatums and approve clear trade-offs. |
| **6** | **Cost, Timeline & Dependencies** | ¼ page | Realistic 9–5 engineering-weeks, infra OpEx delta, explicit cross-team dependencies. |
| **7** | **Rollout, Metrics & Kill Switch** | ¼ page | Canary plan, 30/60/90-day verification metrics, and exact rollback trigger. |

### Five Anti-Patterns That Kill Engineering RFCs
1. **Burying the ask on Page 4:** Busy VPs read Page 1 and skim the rest. Put the recommendation, ROI, and decision ask in the top 5 lines.
2. **Presenting only one option:** Looks dogmatic. Always include *Option 0 (Status Quo)* with its real ongoing cost so inaction isn't treated as "free."
3. **Adjectives instead of numbers:** Replace *"slow, brittle, messy, painful"* with *"p95 4.2s, 3 hotfixes/month, 3 hrs/wk per engineer, 4 manual steps."*
4. **Hiding downsides of your preferred option:** Explicitly listing the 1–2 real trade-offs of your recommended option **increases** executive trust immediately.
5. **No kill switch / rollback trigger:** Executives fear irreversible bets. Showing a cheap canary + 60-second rollback makes saying "Yes" low-risk.

---

## 4. The Async Alignment Algorithm (Getting "Yes" Without Office Politics)

Cold-dropping an RFC into a 15-person meeting triggers defensive egos and bike-shedding. Principals win alignment **asynchronously in writing** before the meeting even starts:

1. **Step 1 — Red-Team Your Own Draft (15 min):**
   Ask three questions before anyone else sees it:
   * *What will the **PM** hate?* ("Does this delay my Q3 feature?") → Show the exact schedule trade-off or how it speeds Q4 up.
   * *What will the **VP/Director** question?* ("What's the cost and rollback risk?") → Put cost + rollback in the BLUF.
   * *What will the **most skeptical Staff Engineer** poke at?* ("What about legacy clients / cache invalidation / edge cases?") → Answer it directly in Section 4.
2. **Step 2 — Targeted Pre-Reads (48–72 hours before broad review):**
   Send the doc individually to the **2–3 decision-makers or vocal skeptics** with a narrow, low-friction prompt:
   > *"Before I share this broadly on Thursday, could you sanity-check Section 5 (Options/Trade-Offs) and flag any blind spots on [their domain]?"*
   When people contribute one tweak early, they become **co-owners** instead of blockers.
3. **Step 3 — Short Decision Closure (25 min max, or purely async):**
   * 5 min silent read of open comments → 15 min resolving only unresolved trade-offs → 5 min recording the explicit decision at the top of the doc:
     `Decision: Approved Option 1 (VP Eng + PM Lead, 2027-03-14).`
   * If leadership chooses a different option (e.g., holds an aggressive date and cuts scope), **record their decision neutrally in the doc header**—now accountability is permanently documented without conflict.

---

## 5. Worked Principal RFC Examples (Before vs. After)

### Worked Example A: Turning a Technical Idea Into a Principal RFC

**Weak (L5/L6) Pitch:**
> *"Our Smart TV SPAs hardcode `PUBLIC_URL` at build time, which is super brittle. We should refactor Webpack to set `__webpack_public_path__` dynamically and add GitHub Actions workflows to deploy PR previews to S3."*

**Principal (L7) RFC — Executive Summary & Trade-Off Matrix:**

> **RFC-014: Build-Once SPA Delivery & Automated Ephemeral PR Previews**  
> **Author:** Bradley Awodu | **Status:** Proposed | **Decision Needed By:** Friday, Mar 14  
> **Approvers:** VP Client Engineering, Director of QA, Platform Infra Lead
>
> **Executive Summary (BLUF):**  
> Our Smart TV web apps currently require environment-specific rebuilds and share contended staging environments, costing an estimated **~3,000 engineering/QA hours per year (~1.5 FTEs / ~$375K)** in build waits, local setup friction, and late-caught environment bugs. Because multi-OEM portal paths and AWS/DRM/VPC constraints rule out off-the-shelf SaaS hosting (Vercel/Netlify), we propose delivering **Vercel-grade developer velocity natively on AWS**: decoupling SPA asset/routing paths at runtime (`build once, deploy anywhere`) and deploying isolated live S3/CloudFront preview URLs on every pull request. **Cost:** 2 Staff eng-weeks (~$15K) + <$200/mo AWS OpEx. **Return:** Eliminates staging bottlenecks, enables exact-artifact promotion from QA to Prod with 60-second rollback, and pays back in <3 weeks. **Ask:** Approve Option 1 for Sprint 12 execution.
>
> **Options Considered:**
>
> | Option | Description | Upfront Cost | Ongoing Cost | Risk / Trade-Off |
> | :--- | :--- | :--- | :--- | :--- |
> | **0: Status Quo** | Keep build-time `PUBLIC_URL` + shared `dev`/`stg` | $0 | ~$375K/yr eng/QA friction + high hotfix risk | Staging contention worsens with each new OEM launch |
> | **1: Runtime Base-Path + S3/CF PR Previews *(Recommended)*** | Dynamic `__webpack_public_path__` + CDK S3/CF versioned paths + auto PR preview links | 2 eng-weeks (~$15K) | ~$180/mo AWS (auto-expire PR prefixes at 14 days) | Requires 1-time migration of static asset/redirect helpers across 4 apps |
> | **2: Full Managed Preview Platform (Vercel/Netlify Enterprise)** | Move hosting off AWS to third-party SaaS | 3–4 eng-weeks + security/vendor review | $30K–$60K/yr SaaS license + egress | Extra vendor lock-in; loses tight VPC/CloudFront/DRM parity |
>
> **Success Metrics (Measured at Day 30 & Day 60):**
> * Median PR review-to-merge time reduced by `≥ 25%`.
> * `100%` of Smart TV releases promoted from exact QA-verified commit artifact (zero prod rebuilds).
> * Zero staging-environment-only regressions reaching production (`index.html` short TTL + S3 versioning rollback tested in <60s).

---

### Worked Example B: The 1-Page Executive Scope-vs-Date Decision Memo *(The Anti-Crunch Tool)*

Whenever leadership pushes an unrealistic launch date, send this exact 1-page written memo to PM + EM + Director (zero emotion, pure decision math):

> **Decision Memo: Partner Launch Target Scope vs. Date Trade-Off**  
> **Author:** Bradley Awodu (Tech Lead) | **Date:** May 6 | **Decision Needed By:** May 8
>
> **1. Verified Baseline (Facts):**
> * Decomposed launch backlog (`Epic A` + `Epic B`): **109 pointed dev points** remaining.
> * Current team velocity at sustainable 40-hr capacity: **~22 points/sprint (2 weeks)** → **~10 weeks** of engineering + 2 weeks OEM certification/QA.
>
> **2. Options for Leadership Sign-Off:**
>
> | Option | Ship Date | Delivered Scope | Reliability & Team Risk |
> | :--- | :--- | :--- | :--- |
> | **A: Date-Driven Cut** | July 15 | Core auth + browse + playback MVP (62 pts); defer secondary features to Aug fast-follow | **Low** — clean QA window, sustainable pace |
> | **B: Scope-Driven Date** | August 20 | Full parity (109 pts) including all secondary features | **Low** — full QA & OEM cert coverage |
> | **C: Hold Date + Full Scope** | July 15 | Full parity (109 pts) — requires ~1.8× current capacity | **High** — requires either +3 immediate engineers (ramp lag) or sustained overtime with high risk of failing OEM cert / post-launch P0 regressions |
>
> **3. Recommendation & Ask:**
> Engineering recommends **Option A** if the July 15 partner announcement is fixed, or **Option B** if full feature parity is required for launch. Please confirm which option we are locking by Thursday so we can freeze sprint scope accordingly.

*(Notice the power of that memo: you never say "no," you never look negative, you never absorb an impossible promise, and whoever picks the option owns the trade-off in writing.)*

---

## 6. Six-Week Deliberate Practice Plan (2–3 Hours/Week)

You build L7 writing muscle by writing **real RFCs on concrete systems**, not by reading theory passively:

| Week | Exercise (2–3 hrs) | Goal |
| :---: | :--- | :--- |
| **1** | Retro-write **RFC #1:** *Build-Once SPA & Live PR Previews* (max 3 pages, using the template above) | Nail BLUF + velocity ROI math + 3-option matrix |
| **2** | Retro-write **RFC #2:** *Constrained Smart TV Playback Stability (`dash.js` + Widevine Capability Boundary)* | Practice translating technical playback metrics into ARR/churn protection |
| **3** | Retro-write **RFC #3:** *Multi-Repo Platform Standardization (180-Package Monorepo Governance, Cross-Framework React/Vue CDK Templates, CodeBuild → GitHub Actions Migration & Distinguishable Error Taxonomy)* | Practice cross-org scope, ownership boundaries, error-telemetry ROI, and non-goals |
| **4** | Write **Decision Memo #1:** *1-Page Scope-vs-Date Trade-Off Memo* (modeled on Hisense/Tetsuo, anonymized) | Master calm, zero-emotion executive risk escalation |
| **5** | Write **RFC #4 (New Domain — Medicine × CS):** *Reproducible Clinical Data Ingestion & Audit Pipeline* | Prove you can write an L7 RFC in a brand-new domain |
| **6** | **Red-Team Audit:** Score all 4 RFCs against the 10-Point Principal Rubric below and tighten every doc by 20% | Cut filler; maximize signal-per-sentence |

### The 10-Point Principal RFC Self-Audit Rubric
Score each RFC `0` or `1` per item (target **≥ 9/10** before sharing):
1. `[ ]` Can a VP understand the problem, cost, return, and exact ask in **under 60 seconds** from Page 1?
2. `[ ]` Are **all baseline claims quantified** (zero vague adjectives like "slow" or "messy")?
3. `[ ]` Are **Explicit Non-Goals** clearly stated?
4. `[ ]` Is **Option 0 (Do Nothing)** included with its real ongoing cost?
5. `[ ]` Are **at least 3 options** compared in an objective trade-off matrix?
6. `[ ]` Are the **real downsides** of your recommended option stated honestly?
7. `[ ]` Is engineering effort estimated at **sustainable 40-hr/wk velocity** (never assuming overtime)?
8. `[ ]` Are **system invariants & failure modes** stated explicitly?
9. `[ ]` Are **30/60/90-day verifiable success metrics** defined?
10. `[ ]` Is there a concrete **canary rollout & rollback trigger**?
