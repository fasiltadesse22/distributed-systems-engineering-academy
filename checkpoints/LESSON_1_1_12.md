# Lesson 1.1.12 — Repeated Commands and Duplicate Business Effects

**Checkpoint status:** Both Type A implementations independently **MERGED** and **POST-MERGE VERIFIED**, with immutable Java and Academy source checks. This Academy documentary finalization is a separate PR subject to its own CI and post-merge confirmation.  
**Authority:** Master Roadmap V1.0 / Cluster 1.1 blueprint V0.1 and structured source / Chapter 3 / Part 1.1.12. **Question:** Why can a command be received twice and what should remain unchanged?

## Authoritative baselines, source and immutable implementations

| Repository | Starting exact main | Merged implementation | Delivery |
|---|---|---|---|
| Learning Academy | \`8b9e55dbc79e2eea3e083d7c463d7610fa5da910\` | **\`482582faf4d31caa0fbce8fa2a4abd0ed1ff87c3\`** | [Academy PR #20](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/pull/20), 47 canonical topics, 4 labs and test/registry/evidence changes |
| Java Food Ordering Platform | \`c24e9ac3599ef73d6039c7b3f4fc8b2b27d2d036\` | **\`7079ee86dbf1498ad8ea1125d70f2e91b4acb9ba\`** | [Java PR #13](https://github.com/fasiltadesse22/food-ordering-platform-new/pull/13), opt-in JVM-local scoped classroom replay with 13 new Spring tests |
| Java documentary finalization | Implementation as above | **\`017e899bb70a8c194170cb77916654815a89b5a8\`** | [Java PR #14](https://github.com/fasiltadesse22/food-ordering-platform-new/pull/14), [final verified 102-test/HTTP CI](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/47178251453) |

Starting Academy CI [standard 46890886510](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46890886510) ran 108/108 Vitest and [desktop Chromium 46890886688](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46890886688) ran 71/71. Starting Java CI [46888931233](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/46888931233) ran 89/89 JUnit and live packaged HTTP smoke.

**Canonical manuscript:** [content/lessons/1.1.12.md](../content/lessons/1.1.12.md), 47 full independent sections, approximately 11,532 words, Git blob SHA **\`fc207eb472356e0b1fd39a65aa310e4d9b873115\`**. Deep topics cover delivery/command/intent/effect identities; semantic idempotency and delivery guarantees; same key/different payload; source evidence and unknown outcomes; response loss, retries and cache scope/expiry; five command families (place, accept, pay, cancel, refund); untrusted keys and canonical payloads; independent payment attempt versus provider capture; state rejection versus replay; local maps and concurrency; practical tests; production incident diagnosis; banking/booking/inventory transfer and Staff mastery.

**Visual Textbook V2:** one continuous reader, existing Chapter → Lesson → Topic outline, 47 stable topic IDs/old numerical links, four unique source-marker labs:
1. Duplicate-command ledger: scoped command keys, changed payload conflicts, local effect counters, receipt reset and **real repeated POST negative**.
2. Lost-response retry timeline: independent RequestId/CommandId/OrderId labels; first Applied or Rejected, reply loss, stable/new/changed key.
3. Five-family command semantic matrix: real implementation boundary, local replay, legitimate new attempt and unresolved authority.
4. Ten prediction-before-reveal questions: duplicate receipts, local retry, provider observations, key scope, reset and exactly-once overclaim.

All eleven blueprint obligation fields map to source topic IDs and structural tests; the Academy source-fidelity manifest pins the original blob. These checks are **structural pointers**, not independent proof that prose or domain assumptions are complete. The 11 previous canonical lesson manuscripts and frozen stable links were **not rewritten**. Corpus becomes twelve authored lessons, **307 topics** and **49 contextual labs**, with 1.1.13–1.1.20 still blueprint-only.

## Java source scope and precise executable guarantee

New \`application/simulation/LocalCommandReplayService\` is an **opt-in one-JVM teaching wrapper** around the separate local \`LocalCompositionSimulation\`. Key = (\`OrderId\`, untrusted caller-supplied teaching scope, command ID); exact immutable teaching Command value = action, actor, evidence-assumption flag and deterministic simulator preset. \`ConcurrentHashMap.compute\` serializes reception for one key in one JVM.

- New key: evaluate the existing local simulated decision once and store Applied/Rejected; optionally return First(outcome).
- Same key/same payload: Replayed(original), **identical first outcome**, no new local simulation decision/fact.
- Same key/different payload: Conflicted(REPLAY_KEY_PAYLOAD_CONFLICT), no new local effect.
- Deliberately dropped reply after local decision: caller sees ResponseLost with no outcome; retry under same key returns original decision. This is **local fault modeling**, not a real provider timeout.
- Fresh wrapper with surviving underlying session: old receipts are absent; a repeated key becomes a new first invocation and may be rejected by existing state guard. **Not** a real process restart.

The [Java 1.1.12 engineering contract](https://github.com/fasiltadesse22/food-ordering-platform-new/blob/7079ee86dbf1498ad8ea1125d70f2e91b4acb9ba/docs/engineering/LESSON_1_1_12_LOCAL_COMMAND_REPLAY_CONTRACT.md) and [Java checkpoint](https://github.com/fasiltadesse22/food-ordering-platform-new/blob/017e899bb70a8c194170cb77916654815a89b5a8/checkpoints/LESSON_1_1_12.md) are the primary Java evidence sources.

**Actual public POST /api/orders remains unchanged**: each repeated valid POST can create a different volatile OrderId. \`X-Request-ID\` is tracing/correlation, NOT an idempotency key. No production Idempotency-Key header, durable dedup table, customer intent key, authenticated caller scope, provider operation key, bank capture/refund, merchant acceptance, kitchen action or cross-JVM guarantee was implemented. POL-01–POL-10, especially POL-08, remain **UNRESOLVED**; ADR 0001 and ADR 0002 unchanged.

## Executed positive, negative, concurrency and regression evidence

Java [feature CI 47176168016](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/47176168016), [source post-merge CI 47176510368](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/47176510368) and [final Java documentation merge CI 47178251453](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/47178251453) **PASSED 102/102 JUnit**, repository governance, Maven executable packaging and live HTTP 201/422 smoke. +13 local Spring tests exercised exact replay, conflicting payloads, caller scope/Order identity, merchant/payment/refund/cancel actions, first success/rejection with lost reply, new-wrapper reset, same PaymentAttemptId with a *new* observation identity, missing-session failures, and ten concurrent same-key callers yielding **one First, nine Replayed, exactly one simulated fact**. Existing negative real POST double intake and fake store write-then-throw tests remain green.

Academy [feature standard CI 47177963589](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/47177963589) **PASSED 119/119 Vitest across 23 files**, source/coverage/progress/governance checks, TypeScript and production build. [Corrected feature desktop Chromium 47177963563](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/47177963563) **PASSED 77/77 tests** (including six new scoped-replay UI tests and previous lesson regression).

**Transparent failure and repair:** [Initial feature desktop CI 47177661138](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/47177661138) reported **76/77 passed** and one test-only text mismatch. The test expected uppercase “Step” inside a result region rendering “Selected step:”. The assertion was corrected to the real accessible explanation; no state model, Java business rule or test case was removed. Corrected feature standard and desktop checks both passed.

Academy exact implementation-merge [standard CI 47178579660](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/47178579660) **PASSED 119/119 Vitest** and source/coverage/governance, TypeScript and build; [desktop Chromium CI 47178579814](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/47178579814) **PASSED 77/77 desktop tests**, on immutable Academy implementation-merge SHA `482582faf4d31caa0fbce8fa2a4abd0ed1ff87c3`. The documentary finalization PR must independently pass standard/desktop CI, merge, then verify final main.

## Known limits, preserved decisions and readiness

All asserted replay guarantees apply to **the same exact scoped key and equal classroom Command in one running JVM**. No key lifetime/TTL or canonical API payload is approved, no database constraint/persistent receipt, no crash/restart survival, no provider idempotency, no independently authenticated merchant action, no cross-process coordination, no distributed exactly-once business effect, no real refund or capture. Java and React tests prove local mechanisms and model consistency only, not source-authoritative effects. Real order-intake repeated POST is still intentionally non-idempotent.

**Next:** 1.1.13 (Cancellation-versus-acceptance interleaving) remains **NOT STARTED**. Do not initiate its scope inside this checkpoint. All old source/evidence checkpoints remain intact.

**Implementation freeze:** Academy \`482582faf4d31caa0fbce8fa2a4abd0ed1ff87c3\`, Java \`7079ee86dbf1498ad8ea1125d70f2e91b4acb9ba\`, Java documentary \`017e899bb70a8c194170cb77916654815a89b5a8\`. Independent Academy documentary commit and final CI are to be appended by PR merge evidence, not guessed.
