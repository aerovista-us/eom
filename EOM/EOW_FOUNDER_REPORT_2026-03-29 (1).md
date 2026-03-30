# End-of-Week Founder Report
## Week Ending March 29, 2026

**Scope:** Founder-level rollup across AeroVista, NXCore, AeroCoreOS, AVCC, Business Suite, reporting, SOT portfolio work, and NXCal. **Excluded:** home buying, selling, foreclosure, investor/property negotiation, comps, and related real-estate transaction work.

---

## 1) Executive Summary

This week produced the strongest structural reset in the current AeroVista cycle.

The most important change is that the operating model is no longer centered on raw host ports and improvised access. The company now has a real private operator surface under `aerocoreos.com`, with Cloudflare Access acting as the enforcement wall and AVCC, AeroCoreOS shell, Business Suite, and NXCal now participating in that private path. The work did not finish everything, but it moved the company from fragile intent into a usable internal operating lane.

At the same time, the reporting backbone, SOT portfolio rollup path, and Business Suite execution surface all became materially more real. That matters because AeroVista is not just becoming safer; it is becoming easier to run.

The founder-level read is simple:

- the private operating wall now exists,
- the public/private boundary is clearer,
- Business Suite is inside the wall,
- NXCal now has a real routed runtime,
- n8n is now fully cut over onto the private surface,
- reporting and portfolio review are no longer just concepts,
- and the remaining work is normalization, overlap retirement, and backup maturity.

This is a major stabilization milestone.

---

## 2) What Changed This Week

## A. The domain boundary became real

A clear north-star split was established and then materially executed:

- `aerovista.us` = public brand and product surface
- `aerocoreos.com` = private operating surface

This is more than naming. It creates a working rule for exposure decisions, access control, service promotion, and future architecture cleanup.

### Founder meaning
This reduces ambiguity. The team no longer has to ask whether an operator surface should be public just because it has a browser UI. The answer is now much clearer: if it helps run the company, it belongs behind the private wall.

---

## B. The private operating surface is now live

The following private routes are now treated as the real operator model:

- `https://shell.aerocoreos.com`
- `https://avcc.aerocoreos.com`
- `https://traefik.aerocoreos.com`
- `https://avcc.aerocoreos.com/business-suite/`
- `https://avcc.aerocoreos.com/NXCal/`
- `https://n8n.aerocoreos.com/`

Cloudflare Access is now the enforcement boundary for these routes.

### Founder meaning
This is the single biggest infrastructure-level win of the week. It means internal operations are now being shaped intentionally instead of being exposed by convenience.

---

## C. Key direct-bind retirements were completed

The most important shared-system side doors were retired from their prior direct-port posture:

- shell direct `3003`
- AVCC direct `3001`
- Traefik dashboard direct `8083`
- Business Suite direct `3010`
- n8n direct `5678`

### Founder meaning
This is the point where the system starts feeling like a platform instead of a lab bench.

---

## D. n8n completed the private cutover

n8n is now fully cut over to the private model.

Current route:

- `https://n8n.aerocoreos.com/`

Current March 29 state:

- hostname exists in the `aerocoreos.com` Cloudflare zone
- Cloudflare Access is enforcing on that hostname
- unauthenticated external requests get a `302` redirect into Access
- direct host access on `http://100.115.9.61:5678/` now fails
- the container still listens on internal `5678/tcp`, but the host bind is gone

### Founder meaning
This is important because it removes one more major operator tool from the old raw-port habit. It also reinforces the rule that browser-accessible internal tools belong behind the private wall, not on exposed host ports.

---

## E. AeroCoreOS and AVCC recovered after the cutover

The cutover did not just create private routes; it forced cleanup of old assumptions.

Work completed included:

- shell build values updated for private AVCC routing
- AVCC CORS corrected for `shell.aerocoreos.com`
- AVCC proxy/embed handling fixed for `http-proxy-middleware@3`
- frame-blocking headers corrected for AVCC private embed routes
- stale shell hydration fixed so old saved windows stop pinning raw IPs and retired ports

### Founder meaning
This matters because AeroCoreOS is supposed to be a durable shell, not a brittle demo. The recovery work made the shell more trustworthy as a real operating layer.

---

## F. Business Suite moved inside the wall and became more usable

Business Suite is now a private routed AVCC surface, not a raw-port sidecar.

Current route:

- `https://avcc.aerocoreos.com/business-suite/`

Major progress this week:

- direct `3010` retired
- AVCC-backed read model established for contacts, team, projects, tasks, and invoices
- global `Create` control added
- module-level create actions added
- empty-state create actions added
- create flows now persist into AVCC for task, contact, prospect, project, team, and invoice
- update persistence exists for major record types
- relationship linking and `Create and link` flows now persist into AVCC
- live verification through the Business Suite proxy passed for create/update flows on contact, task, project, team, and invoice
- local fallback remains in place when AVCC writes fail

### Founder meaning
This is one of the clearest signs that the ecosystem is getting operational. Business Suite is no longer just a visual module; it is becoming a real working surface for structured company data.

### Still open
- delete/archive UX
- unlink and richer relationship management
- stronger invoice/team validation
- browser-backed verification coverage
- work-order read-only integration from `WO__Processing`

---

## G. NXCal crossed from concept to usable routed system

NXCal now has two real surfaces:

1. an embedded AVCC planner lane
2. a standalone private route at `https://avcc.aerocoreos.com/NXCal/`

Progress completed:

- month, week, day, and timeline views
- event create/edit/delete
- task create/edit/delete and scheduling
- project create/edit for local NXCal projects
- AVCC business context visible inside NXCal
- same-origin handling normalized for AVCC and NXCal API calls
- root `Dockerfile` and `docker-compose.yml` added
- built frontend served by backend under `BASE_PATH=/NXCal`
- Traefik private route added for `/NXCal`
- Business Suite now links out to NXCal

### Founder meaning
NXCal is no longer just a calendar idea. It now behaves like a real planning surface connected to the operating stack.

### Still open
- operator acceptance pass on the private route
- retirement decision for legacy `5208` / `5209`
- deeper Business Suite ↔ NXCal scheduling awareness

---

## H. Reporting and ops backbone became usable

AVCC now has a more concrete reporting and operating posture.

Added/established:

- shared ops snapshot generation
- `Reports` now includes `EOD / EOW Dashboard`
- `Reports` now includes `Ops Board`
- operational framing clarified:
  - AVCC work orders = system of action
  - SOT manifests = system of governance
  - report system = system of reporting

### Founder meaning
This is big because it moves AeroVista closer to being measurable and steerable from inside its own stack.

### Still open
- stronger in-runtime report regeneration instead of mostly snapshot-read behavior

---

## I. SOT portfolio intelligence became real enough to review

The portfolio/SOT lane made a major shift from concept to usable rollup.

Completed:

- `portfolio` block added to SOT template/schema
- registry builder upgraded to read nested metadata
- `sot_rollup.py` created
- division and portfolio rollups generated
- major-root, second-batch, and NXCore-control portfolio blocks added

Latest rollup state:

- `project_count: 804`
- `division_count: 7`
- lane counts:
  - `fund: 4`
  - `keep: 8`
  - `fix: 5`
  - `promote: 3`
  - `unassigned: 784`

### Founder meaning
This is enough to start real portfolio review, screenshot-worthy review surfaces, and decision-making around keep/fix/fund/promote lanes. It is not yet enough to claim metadata maturity.

---

## J. AVCC planning artifacts are being integrated into AeroCoreOS

A separate but important shift happened at the shell level: planning work is not just sitting in AVCC docs anymore; it is being incorporated into AeroCoreOS.web.

Integrated or advanced:

- auth mode selector in the shell Start Menu with local persistence
- Settings window content reflecting auth/installability state
- shell app registry expansion with `divisionSlug`, `laneUX`, and `capabilities`
- Start Menu grouping by division lanes
- media continuity entries such as `echoverse-catalog` and `founders-map-v3`
- more central URL resolution through `src/utils/apiConfig.js`
- in-app install control and a dedicated internal `ACOS Settings` app

### Founder meaning
This is the beginning of AeroCoreOS maturing from launcher shell into governed operating surface.

---

## 3) What Was True Earlier in the Week vs. What Is True Now

## Start-of-thread truth
At the start of the stabilization work:

- `40` containers were running
- `30` were publishing host ports
- direct database exposure existed on `5432` and `54333`
- shell still had a direct `3003` bind
- AVCC still had a direct `3001` bind
- Traefik dashboard still exposed `8083`
- `api.insecure: true` was still present
- `cloudflared` private routing was incomplete
- backup evidence was fragmented and restore proof incomplete

## Current end-of-week truth
By the end of the week:

- the private operating surface exists
- shell, AVCC, Traefik dashboard, Business Suite, NXCal, and n8n are on intentional private routes
- Cloudflare Access is the wall in front of the operating surface
- Business Suite and NXCal are now live routed systems instead of unfinished side lanes
- n8n is now accessed at `https://n8n.aerocoreos.com/` instead of direct host port `5678`
- reporting and portfolio rollup work is functional enough to use
- the biggest remaining issues are overlap retirement, launcher normalization, and restore-tested backups

---

## 4) Founder-Level Strategic Implications

## 1. AeroVista now has a real internal wall
This is one of the most important shifts in the entire ecosystem. It changes the quality of future architecture decisions.

## 2. The shell is getting more legitimate
AeroCoreOS is still not fully normalized, but it is now much closer to being the real control plane than a draft wrapper.

## 3. Business Suite is becoming operationally meaningful
It now has enough read/write and relationship behavior to matter.

## 4. NXCal is becoming a real planning lane
It is no longer just backlog vision.

## 5. The reporting + SOT combination is becoming the governance layer
This is the beginning of actual portfolio intelligence instead of ad hoc memory and thread reconstruction.

---

## 5) Remaining Risks and Gaps

## Highest-value unresolved items

### A. Legacy overlap still exists
Still present as overlap rather than preferred path:

- `nxcal-ui` on `5209`
- `nxcal-api` on `5208`
- some shell launch targets still tied to raw ports or legacy assumptions
- private-route adoption and documentation should now use `https://n8n.aerocoreos.com/` consistently

### B. Restore-tested backups are still the biggest platform safety gap
Routing and exposure improved materially, but restore proof is still not broad enough to claim full operational safety.

### C. Business Suite ↔ NXCal shared context is still shallow
The handoff exists, but not yet deep scheduling-aware synchronization.

### D. Reporting regeneration is weaker than reporting read surfaces
The dashboards exist, but the refresh/regeneration path needs strengthening.

### E. Portfolio metadata is still early
The rollup exists, but `unassigned` is still dominant.

---

## 6) Recommended Priorities for Next Week

## Priority 1 — Post-cutover normalization
Treat the platform as being in post-cutover normalization, not in architecture design.

Focus:
- retire overlap
- normalize shell launch targets
- complete private-path acceptance passes
- standardize internal references on `https://n8n.aerocoreos.com/`

## Priority 2 — Backup and restore proof
This is now the most important trust gap.

Focus:
- define backup owner per critical service
- verify restore path per critical store
- record restore-tested dates
- build a broader baseline beyond pocketed backups

## Priority 3 — NXCal acceptance and overlap retirement
Focus:
- authenticated operator validation on `/NXCal/`
- decision on retiring `5208` / `5209`
- polish planning flows only after route/path trust is settled

## Priority 4 — Business Suite depth
Focus:
- delete/archive
- unlink/relink actions
- richer validation
- work-order read integration
- deeper NXCal-aware record linking

## Priority 5 — Portfolio metadata completion
Focus:
- classify more project roots
- reduce `unassigned`
- use the current rollup to support founder review and lane decisions

---

## 7) Suggested Founder Board Buckets Right Now

To keep the next pass clean, I would run the coming week in these five buckets:

- **Private Surface Normalization**
- **Backup / Restore Proof**
- **Business Suite Depth**
- **NXCal Acceptance + Retirement**
- **Portfolio Classification**

That keeps the momentum aligned with the work already completed rather than pulling the stack back into broad exploratory mode.

---

## 8) Founder Bottom Line

This week created a real step-change.

AeroVista now has:

- a working private operating surface
- stronger exposure boundaries
- Business Suite inside the wall
- NXCal on a real routed path
- n8n on a real private routed path
- reporting surfaces that can actually be used
- a portfolio rollup path that can support founder review
- evidence that shell and platform planning are being absorbed into the real operating layer

What remains is not “figure out the shape of the company.”
What remains is:

- normalize the new shape,
- retire overlap,
- prove recovery,
- and keep filling in the governance layer.

That is a much better place to scale from.

---

## 9) Executive Snapshot

**Week posture:** major stabilization milestone

**Biggest win:** private `aerocoreos.com` operator surface is live and enforced

**Best business outcome:** Business Suite, reporting, and SOT rollup now work together as the beginning of a true operating/governance layer

**Most important technical lift:** shell/AVCC recovery and NXCal routed runtime

**Largest remaining risk:** restore-tested backup maturity

**Most important next move:** post-cutover normalization and overlap retirement, with n8n now treated as part of the private standard
