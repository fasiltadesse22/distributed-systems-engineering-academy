# Current Academy Architecture — Through Lesson 1.1.12

**Purpose:** current capabilities, data ownership and non-guarantees. This is not a copy of the full manuscripts, an ADR or an historical checkpoint.

**Current verified lesson implementation:** Academy 1.1.12 code merge `482582faf4d31caa0fbce8fa2a4abd0ed1ff87c3` ([119 Vitest post-merge CI](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/47178579660), [77 desktop Chromium post-merge CI](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/47178579814)); companion Java 1.1.12 Type A implementation `7079ee86dbf1498ad8ea1125d70f2e91b4acb9ba` ([102 JUnit + HTTP CI](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/47176510368)) and Java documentary freeze `017e899bb70a8c194170cb77916654815a89b5a8` ([final CI](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/47178251453)). The [Lesson 1.1.12 historical checkpoint](../../checkpoints/LESSON_1_1_12.md) owns exact evidence. Lesson 1.1.11 and earlier checkpoints remain historical. Revalidate both latest `main` branches, tests and policy register before any new lesson.

## Actual modules and authoritative sources

| Layer | Source | Role and authority |
|---|---|---|
| Learning scope | `docs/roadmap/MASTER_ROADMAP_V1.md` and `content/cluster-1.1/blueprint.json` | 19-phase/93-cluster roadmap; 20 planned lessons in Cluster 1.1 |
| Full canonical text | `content/lessons/1.1.1.md` through `1.1.12.md` | Twelve manuscripts (307 sections); earlier eleven untouched, independent of React |
| Authored registry | `src/lessons/registry.tsx` | One typed authored catalog with editorial labels, stable topic IDs, old numerical link identity, lab source anchors and build-time component path references |
| Source-fidelity baseline | `content/coverage/manuscript-baselines.json` | Git blob SHA of each original manuscript; changes require deliberate source review |
| Blueprint trace | `content/coverage/cluster-1.1-authored.json` | Structural pointers to existing topics/tests, **not proof of pedagogical adequacy** |
| React reader | `src/lessons/shared/TextbookReader.tsx` | Continuous source rendering and exact topic/lab placement; original text accessible |
| Lesson visuals | `src/lessons/lesson111/` … `lesson1112/` | Domain-specific diagrams, scenarios and prediction models; NOT Java execution |
| Application shell | `src/App.tsx`, `src/components/CourseOutline.tsx` | One Chapter → Lesson → Topic sidebar and hash router |
| Java evidence | `content/evidence/java-model-parity.json` and pinned source/CI URLs | Reviewed scenario correspondence only; NO Java runtime is executed in academy CI |
| CI / quality | `scripts/check-content.mjs`, `scripts/check-academy-governance.mjs`, `scripts/check-progress-governance.mjs`, Vitest, Playwright | Source, metadata, application and desktop Chromium regression gates |

## Stability contracts

- A topic has stable `id`, exact original `heading`, concise editorial `nav`, and frozen `legacySection` for pre-stabilization `?section=N` links. New stable links are `?topic=<id>`. An inserted topic may omit a historic index; old links must continue locating the original meaning.
- Each contextual lab has a stable `topicId`, `id`, descriptive `label` and a source-passage `marker`. The renderer places it by matching the marker, not by assuming the paragraph count. If an anchor cannot be found, the interactive lab and full source remain available with a visible diagnostic; governance tests must fail so CI prevents silent drift.
- The base V2 reader still preserves legacy `#topic-N` anchors and `data-testid` identities for desktop browser regressions. The retired guided-card reading mode and second navigation rail are not reintroduced.
- `sectionNavigation.ts` is now a compatibility view of the one registry, not a second authored-title source.
- The registry contains only UI component paths; `src/lessons/lessonComponents.tsx` resolves them eagerly through Vite's build-time glob. The sidebar never imports the UI modules and direct navigation has no lazy-loading gap.
- Reproducibility: committed npm lockfile, `npm ci`, Node 22 CI; existing Rollup `4.68.4` override preserved.

## Lesson 1.1.10 analysis evidence

The new 35-topic Type C curriculum adds a source-backed in-process dependency explorer, a local commit and hypothetical remote sequence timeline, a duplicate/timeout counterfactual explorer and a seven-question boundary prediction lab. Java [ADR 0002](https://github.com/fasiltadesse22/food-ordering-platform-new/blob/8ad83fca330e517563bead38e39cb59da42306da/docs/adr/0002-in-process-collaboration-no-premature-split.md) records an accepted no-split rationale. At the historical Lesson 1.1.10 Type C checkpoint, no Java runtime change was made; the following Lesson 1.1.11 introduced local invariant checks, without new external effects. The remote alternatives are predictions without measurements or executable remote fault tests; import-direction validation is narrow and does not prove owner-aligned modules. Feature-branch verification passed 99/99 Vitest and 65/65 desktop Chromium. Post-merge CI and documentation-finalization evidence is recorded in the Lesson 1.1.10 checkpoint; do not treat content or React models as distributed runtime tests.

## Evidence and non-guarantees

Lesson 1.1.9 adds seven synchronized composition cases, seven prediction questions and three contextual mechanisms. The companion Java application now has an opt-in Spring process-local teaching composition (Java SHA c7d3e2d741883b1aba5fcd1e51f4275ef48344ea, CI https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/44915338911). It does not update a real merchant or payment record. Lesson 1.1.8 added six conceptual effects, eight prediction variants, an undo-versus-compensate inspector, and a source-fact/forward-remedy timeline; no new Java effect or real compensation exists. Conceptual React models do not run Java or external systems. A locally simulated payment/merchant/kitchen state is NOT a payment, source-authoritative merchant commitment or real preparation. Source-pinned Java tests establish narrow code properties, not arbitrary distributed resilience. `content/evidence/java-model-parity.json` maps reviewed Java pure-model fixtures and separately classified local composition expectations only and never runs the Java test suite in academy CI. POL-01–POL-10 remain [unresolved](../domain/CLUSTER_1_1_LESSON_1_1_5_DECISION_BACKLOG.md). The separately governed [Java platform current-state index](https://github.com/fasiltadesse22/food-ordering-platform-new/blob/main/docs/architecture/CURRENT_STATE.md) is authoritative for Java capabilities.

## Lesson 1.1.11 enforcement scope

The academy adds a 42-topic independent manuscript with four purpose-built controls: a quotation/cancellation invariant builder, a rule-to-evidence layer matrix, a two-writer race explorer and an eight-case prediction lab. The Java project now has a **real application pre-save quotation invariant**, plus a **separate classroom-only** cross-lifecycle session invariant and counterexample tests. Quoted totals are checked in the UC-001 application write path, not globally in the bare repository. Direct repository save is a deliberate demonstrated bypass. The single-JVM teaching session remains unauthenticated and volatile. No SQL constraints, durable transactions, cross-JVM consensus or external merchant/payment effects exist. The Java [engineering contract](https://github.com/fasiltadesse22/food-ordering-platform-new/blob/ccd59f7806e7d4c14dedd05c652d6dadad57c173/docs/engineering/LESSON_1_1_11_INVARIANT_ENFORCEMENT_CONTRACT.md) is authoritative for actual enforcement; POL-01–POL-10 remain unresolved.

## Lesson 1.1.12 — Command replay evidence classification

The 47-topic manuscript and four labs distinguish HTTP request, operation key, business intent, local state effect, rendered receipt and real provider outcome. The actual Java [engineering contract](https://github.com/fasiltadesse22/food-ordering-platform-new/blob/7079ee86dbf1498ad8ea1125d70f2e91b4acb9ba/docs/engineering/LESSON_1_1_12_LOCAL_COMMAND_REPLAY_CONTRACT.md) describes a **new opt-in process-local classroom reception ledger** using scoped key and immutable teaching payload equality. Same key/payload replays the original local result; changed payload conflicts; local response-loss simulation yields unknown to caller and matching retry can recover; new wrapper loses receipt memory. **No real HTTP route changed**; repeated POST still creates separate local OrderIds. Scope labels are unauthenticated; no durable store, provider, payment, refund, cross-JVM deduplication or exactly-once claim is available. POL-01–POL-10 remain unresolved.

## Deliberately deferred

No CMS, backend learner accounts, Java clone in CI, microservices, generic diagram framework, forced CSS redesign, full-text search, persistent learner progress, mobile-specific new E2E tests, automated instructional correctness determination, or unapproved business behavior. Existing `src/App.tsx` still owns multiple overview pages; extracting them is deferred unless measured coupling justifies change. Desktop automated checks cannot alone certify human learning effectiveness.
