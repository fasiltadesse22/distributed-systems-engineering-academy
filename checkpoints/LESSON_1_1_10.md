# Lesson 1.1.10 — Workflow Boundaries and Collaboration Without Microservices

**Historical checkpoint status:** Academy implementation and Java ADR separately merged; merge-evidence freeze.  
**Scope authority:** Master Roadmap V1.0, Cluster 1.1 blueprint V0.1 and structured blueprint, Chapter 2, Lesson 1.1.10 — **Type C: concept/architecture analysis**, plus academy instructional implementation.  
**Engineering question:** Which interactions belong in one deployable now, and why?

## Preflight and immutable repository baselines

- Academy starting main: **9b6b5ab3eb4cbd1f4800275f404c53930b35901d** (1.1.9 fully frozen; 91 unit / 60 Chromium successful).
- Java starting main: **71a5172d04f11b26d01f5ba23e1067f0d80e524c** (1.1.9 source and Java checkpoint frozen; 72 JUnit and real HTTP 201/422).
- No open PRs at preflight. Roadmap and precise 1.1.10 blueprint both assign **C**; prerequisite lessons 1.1.5 and 1.1.9 verified.
- Architecture and source inspected: PlaceOrderService, OrderController, local MenuCatalog and OrderRepository implementations, Order and typed IDs, LocalCompositionSimulation, SimulatedPaymentPort, existing tests and import governance, ADR 0001, Lesson 1.1.9 Java contract, policy backlog and both current-state indices.

## Independently merged implementation and ADR

| Repo | Merge and scope | Verification |
|---|---|---|
| Academy | [PR #16](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/pull/16), **b660026e24bb3ad6c9b8070635aa334d8228b641** | [Feature standard CI 46883179313](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46883179313), [feature desktop Chromium CI 46883179296](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46883179296); post-merge [standard CI 46883588202](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46883588202), [desktop Chromium CI 46883588401](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46883588401) |
| Java ADR | [PR #9](https://github.com/fasiltadesse22/food-ordering-platform-new/pull/9), **8ad83fca330e517563bead38e39cb59da42306da** | [Java feature CI 46882184292](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/46882184292), [post-merge CI 46882519321](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/46882519321) |
| Java historical finalization | [PR #10](https://github.com/fasiltadesse22/food-ordering-platform-new/pull/10), **7179bc45432c1134db5072dc0058a597c1e66d05** | [Java feature CI 46883454317](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/46883454317), [post-merge CI 46883634518](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/46883634518) |

The **actual Java implementation** remains at 1.1.9 business commit c7d3e2d741883b1aba5fcd1e51f4275ef48344ea. Lesson 1.1.10 Java changes are **documentation-only** (accepted ADR 0002, historical checkpoint and canonical index links), not new production modules, endpoints, dependency rules or effects.

## Instructional depth and Visual Textbook V2

- [Full canonical lesson manuscript](../content/lessons/1.1.10.md): **35 complete topics**, approximately **6,962 whitespace-delimited words**, immutable source blob **92ce9512459af3f2bad9ad48c7abe71a1e421e4c**. Deep independent prose covers actor/capability/module/deployable distinctions, four boundary types (code, transaction, authority and failure), actual Java call/effect sequence, local atomicity limits, internal port design, semantic responsibility, shared-model coupling, business policy authority, hypothetical remote latency, timeouts and duplicate effects, modular-monolith alternatives, extraction conditions, diagnostic cases and Staff-level defense.
- **Four contextual labs:** source-backed in-process dependency explorer with separately marked hypothetical remote edges and measurable forces; time-indexed intake vs remote sequence marking local save/fact/HTTP acknowledgment; duplicate-command experiment distinguishing current local model and proposed remote timeout/dedup; seven prediction-before-reveal questions with evidence classification. No decorative second reading mode.
- **Registry and coverage:** one new typed entry; 35 stable topic IDs; four unique marker-verified visual lab anchors; all **11** blueprint coverage dimensions have structural topic/test pointers; model assertions, new desktop Chromium tests, existing reader and topic-link regression retained.
- Previously authored lessons 1.1.1–1.1.9 and their manuscript Git blobs were not rewritten. The academy now has **10 authored lessons, 218 topics and 41 contextual labs** across Cluster 1.1. Lessons 1.1.11–1.1.20 remain blueprint-only.
- Content coverage, checksum and navigation checks are **structural**, not an expert proof of teaching mastery. React models are explanatory counterfactuals; no JVM or transport is invoked by React.

## Tests, failures and negative evidence

Feature PR #16 CI passed **99/99 Vitest tests across 21 test files**, content/coverage/progress governance, TypeScript typecheck and production build; desktop Chromium passed **65/65 tests** (including the new 1.1.10 route, interactive toggles, timeline, duplicate hypotheses, prediction reset, navigation, history, theme and earlier lessons). Both **post-merge** workflows PASSED against exact academy b660026e24bb3ad6c9b8070635aa334d8228b641: [standard CI 46883588202](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46883588202) = **99/99 Vitest**, source/governance, TypeScript and production build; [desktop Chromium 46883588401](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46883588401) = **65/65 tests**. No mobile-specific new browser acceptance was introduced. No mobile-specific new browser acceptance was introduced.

Java post-merge CI on ADR revision 8ad83fca330e517563bead38e39cb59da42306da and final documentation 7179bc45432c1134db5072dc0058a597c1e66d05 passed governance tests/import checks, Maven verification (**72 JUnit, zero failure/error/skipped**), executable JAR and live HTTP 201 with PENDING merchant and NOT_STARTED payment, plus unavailable item HTTP 422. No new Java tests were justified because actual source and previously enforced import contracts did not change. Existing failure-evidence matrix remains authoritative.

**Observed:** current in-process dependency direction, volatile create-only OrderId update and local teaching composition, incomplete logical idempotency, no-op local simulated merchant second decision. **Predicted only:** remote response loss after merchant commit, durable same-key dedup, network tail latency and independently operated source owners. The TypeScript duplicate explorer correctly distinguishes unknown caller observation from stipulated remote outcomes. No real remote service, merchant request, bank capture/refund or distributed fault was executed.

## Preserved invariants, ADR and subsequent boundary

[Java ADR 0002](https://github.com/fasiltadesse22/food-ordering-platform-new/blob/8ad83fca330e517563bead38e39cb59da42306da/docs/adr/0002-in-process-collaboration-no-premature-split.md) accepts one deployable with explicit semantic Order/Restaurant/Payment responsibilities and documents hypotheses/measurements required for reconsideration. It refines, not replaces, ADR 0001. No real merchant/payment/kitchen authority, durable data, cross-instance transaction, Saga/outbox or idempotency mechanism was added; POL-01–POL-10 remain **UNRESOLVED** in the [business decision register](../docs/domain/CLUSTER_1_1_LESSON_1_1_5_DECISION_BACKLOG.md).

Academy implementation freeze **b660026e24bb3ad6c9b8070635aa334d8228b641**; Java ADR **8ad83fca330e517563bead38e39cb59da42306da**; Java documentation **7179bc45432c1134db5072dc0058a597c1e66d05**. This academy checkpoint/final progress correction is submitted through a **separate evidence-finalization PR**; its merge and post-merge CI must be independently checked. **Lesson 1.1.11 has not started.**
