# Safe Phase Plan — AeroVista / AeroCoreOS Domain Rollout

## Goal
Move from a mixed environment of routed private tools plus remaining legacy direct-port behaviors into a clean, repeatable operating model:

- **AeroVista** = public experience plane
- **AeroCoreOS** = private operating plane
- **AVCC** = private module hub for internal tools where practical

## Guiding Safety Rules
1. Do not retire a legacy endpoint until the new route is validated by real operator use.
2. Do not create new hostnames unless they reduce confusion, improve security, or support a clear product story.
3. Prefer AVCC-routed modules over extra admin subdomains when possible.
4. Keep public learner and customer experiences on AeroVista unless there is a strong reason not to.
5. No victory lap until backup and restore are proven with a real drill.

---

## Phase 1 — Canonical Route Freeze
### Objective
Define the official route for each major system.

### Deliverables
- Canonical route list published
- Legacy route list published
- Owner assigned for each route
- Team bookmarks/launch links updated

### Priority systems
- shell.aerocoreos.com
- avcc.aerocoreos.com
- traefik.aerocoreos.com
- avcc.aerocoreos.com/business-suite/
- avcc.aerocoreos.com/NXCal/
- n8n.aerocoreos.com

### Exit criteria
- Team can answer “what is the official URL?” for each core system
- No new docs or shortcuts point users to direct ports

---

## Phase 2 — Build Missing Destinations
### Objective
Create the obvious missing destinations before pushing more retirements.

### Deliverables
#### Public
- training.aerovista.us
- bytecast.aerovista.us

#### Private
- avcc.aerocoreos.com/training/
- avcc.aerocoreos.com/reports/
- avcc.aerocoreos.com/portfolio/
- avcc.aerocoreos.com/sot/

### Exit criteria
- Each destination loads, is reachable at the intended domain/path, and has a clear purpose statement

---

## Phase 3 — Parallel Validation
### Objective
Run old and new access paths in parallel just long enough to verify the new model.

### Validation checklist
- Route works behind intended auth boundary
- Same-origin behavior works
- Read path works
- Write path works
- Embedded shell path works where applicable
- Reporting/data refresh path works
- Rollback method documented

### Exit criteria
- Validation note completed for each route
- At least one real operator pass completed

---

## Phase 4 — Controlled Retirement
### Objective
Remove overlapping direct ports and legacy access patterns safely.

### Candidate retirements
- Legacy NXCal ports 5208 / 5209 after acceptance
- Old mental model around 3001 / 3003 / 8083 / 3010
- Other old raw-port tools after route-or-retire sweep

### Steps
1. Announce retirement target
2. Confirm replacement route
3. Confirm rollback path
4. Remove old launcher/bookmark/doc references
5. Retire host bind or container exposure
6. Re-test production path

### Exit criteria
- No active team dependency on retired path
- Docs match reality

---

## Phase 5 — Training Split Launch
### Objective
Separate learning experience from training operations.

### Target shape
- training.aerovista.us = learner portal
- bytecast.aerovista.us = immersive player/PWA
- avcc.aerocoreos.com/training/ = admin, authoring, reporting

### Required pieces
- learner navigation
- course/episode catalog
- progress reporting path
- admin assignment and review tools
- manager-facing visibility

### Exit criteria
- Team knows where learners go
- Team knows where managers/admins go
- Training analytics/reporting path exists

---

## Phase 6 — Restore-Tested Safety
### Objective
Prove the platform can recover.

### Drill
- snapshot/export
- controlled service failure
- restore
- verification of data + route + auth behavior

### Exit criteria
- documented restore steps
- named owner
- last successful restore date recorded

---

## Recommended Order of Execution
1. Freeze canonical routes
2. Build training and portfolio destinations
3. Validate NXCal and Business Suite routed paths
4. Normalize reporting route
5. Retire NXCal legacy ports
6. Sweep remaining raw-port tools
7. Complete restore drill

---

## Weekly Ops Cadence
### Monday
- route status review
- blocker check

### Wednesday
- validation pass for current migration targets

### Friday
- update progress board
- record retirements and next-week targets
- publish ByteCast team brief

---

## Definition of “Done”
The rollout is “done” only when:
- core public and private domains are clearly separated
- legacy direct-port habits are retired or formally exempted
- training has both public learner and private admin surfaces
- reporting and portfolio views have stable routed homes
- backup and restore have been proven in practice
