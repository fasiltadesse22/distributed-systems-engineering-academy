# Lesson 1.1.11 — Invariant Versus Validation Versus Database Constraint

**Checkpoint status:** Java and Academy implementations independently **MERGED** and **POST-MERGE VERIFIED**; historical evidence frozen. The separate Academy documentary finalization PR also requires independent green CI after merge.  
**Scope:** Master Roadmap V1.0 · Cluster 1.1 blueprint V0.1 and structured blueprint · Chapter 3 · **Type A**, Java local invariant evolution plus Visual Textbook V2 lesson.

## Immutable starting state and independent implementations

| Repo | Starting main | Verified implementation source | Change |
|---|---|---|---|
| Academy | 2f748e99596303e0f8bc0a08ccd311aa72813aa1 | 9f20fe6117247a6b1f1bbf91de87dc576645da92 | [PR #18](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/pull/18): 42-topic manuscript, 4 contextual labs, registry/governance tests |
| Java | 7179bc45432c1134db5072dc0058a597c1e66d05 | ccd59f7806e7d4c14dedd05c652d6dadad57c173 | [PR #11](https://github.com/fasiltadesse22/food-ordering-platform-new/pull/11): domain/application and classroom invariants, +17 JUnit |
| Java checkpoint | Java code as above | c24e9ac3599ef73d6039c7b3f4fc8b2b27d2d036 | [PR #12](https://github.com/fasiltadesse22/food-ordering-platform-new/pull/12): historical checkpoint and canonical current-state references |

Academy canonical manuscript: [content/lessons/1.1.11.md](../content/lessons/1.1.11.md); **42 sections, approximately 11,019 words**, immutable blob **2558b5732297e412190b00f2f3c7b56b119f6d1a**. Its full argument is understandable without labs. It derives formal state and transition predicates, field/command validation, authority and source evidence, real UC-001 application invariants, modeled cancellation and unknown capture, quote arithmetic, check-then-act race, one-JVM atomicity, hypothetical SQL CHECK/UNIQUE/FK and transaction isolation, diagnosis, Staff-level design defense and transfer to banking/reservations/inventory.

Four source-marker verified contextual learning mechanisms:
1. Quote/cancellation builder with actual app pre-save versus direct-map bypass and nonexisting SQL toggle.
2. Three-column rule-to-evidence matrix: HTTP validation, domain/application decision and hypothetical database constraint.
3. Two-writer race timeline: unprotected guard, one-JVM atomic session and hypothetical database conditional commit.
4. Eight-question prediction-before-reveal lab with evidence category and causal explanation.

One typed registry entry and 42 stable topic identifiers, exactly four unique source markers, all 11 blueprint fields with structural pointers, canonical Git blob pinning and Java evidence fixture. Earlier ten canonical manuscript blobs remain untouched. Corpus now **11 complete manuscripts, 260 topics, 45 contextual labs**; 1.1.12–1.1.20 remain blueprint-only. Structural source audits do not replace expert content review.

## Java code, actual runtime boundary and negative proof

**Real UC-001 path:** \`domain/OrderIntakeInvariants.java\` inspects final quoted Order before \`application/PlaceOrderService\` calls \`OrderRepository.save\`. Asserts 1–20 distinct item codes, nonblank identities, valid quantities, nonnegative unit cents, overflow-safe product and sum, consistent lineTotal and total quote. Throws an internal state error on an impossible internally prepared quote rather than masquerading as business HTTP 422. Actual POST/GET semantics and PENDING/NOT_STARTED statuses remain unchanged.

**Separate classroom path:** \`application/simulation/LocalCompositionInvariants.java\` asserts hypothetical merchant acceptance before simulated preparation, required simulated completion milestones, refund cause and contiguous local observation ordinals. \`LocalCompositionSimulation.begin/advance\` checks these before one-JVM map writes, preserving existing command guard and exact rejected-Snapshot identity. No source-authenticated merchant, bank capture/refund, kitchen or durable Order update occurs.

[Java engineering contract](https://github.com/fasiltadesse22/food-ordering-platform-new/blob/ccd59f7806e7d4c14dedd05c652d6dadad57c173/docs/engineering/LESSON_1_1_11_INVARIANT_ENFORCEMENT_CONTRACT.md) and [Java historical checkpoint](https://github.com/fasiltadesse22/food-ordering-platform-new/blob/c24e9ac3599ef73d6039c7b3f4fc8b2b27d2d036/checkpoints/LESSON_1_1_11.md) own detailed Java mechanism/test evidence; this Academy record does not duplicate their contract.

## Executed tests, corrections and missing guarantees

Java [PR CI 46887258352](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/46887258352), [post-implementation CI 46887542352](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/46887542352) and [final Java checkpoint post-merge CI 46888931233](https://github.com/fasiltadesse22/food-ordering-platform-new/actions/runs/46888931233) **PASSED**: **89/89 JUnit**, source/governance validator, Maven executable JAR, GET fixture menu, HTTP POST 201 with truthful local intake and 422 unavailable menu item.

New Java evidence: nine pure Order invariants; five pure classroom composite consistency cases; three full Spring integrated state-illegal but shape-valid command cases. Critical negative: a direct \`InMemoryOrderRepository.save\` **can write a malformed Order** because the new quote checker is enforced at the **application** pre-save path, not universally in the store. Existing tests also demonstrate same-key map create exclusion and independent repeated POST creating distinct OrderIds. New classroom checks are only a **single-JVM** invariant, not bank/merchant fact or distributed transaction.

Academy [feature standard CI 46889346406](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46889346406) **PASSED 108/108 Vitest across 22 test files**, content, coverage, progress governance, TypeScript and production build. [Feature desktop CI 46889346491](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46889346491) **PASSED 71/71 Playwright Chromium**, preserving prior manuscripts/links, theme/history and source-anchored labs. [Implementation-merge standard CI 46889809932](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46889809932) **PASSED 108/108** on exact merged SHA 9f20fe6117247a6b1f1bbf91de87dc576645da92. [Implementation-merge Chromium 46889810021](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46889810021) **PASSED 71/71 Playwright desktop tests** against the exact implementation-merge SHA. Documentary finalization is a separate PR, with its own post-merge evidence required.

Earlier Academy CI failures were not concealed:
- [46888614180](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46888614180) failed a prematurely published README link to nonexistent 1.1.11 checkpoint. Repaired by retaining the actual 1.1.10 checkpoint link until finalization creates the new record.
- [46888888733](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46888888733) failed TypeScript because a \`race()\` brace prematurely ended the function. Corrected without changing intended race semantics.
- [46889098836](https://github.com/fasiltadesse22/distributed-systems-engineering-academy/actions/runs/46889098836) passed typecheck but failed one overly literal manuscript keyword assertion (107/108 passed). Corrected the assertion to look for the manuscript's real explicit “no SQL engine” statement, not a phrase it never used. No source depth or Java invariants were weakened. Corrected workflows later passed.

**Not implemented/verified:** PostgreSQL, SQL constraints/transactions, database restart durability, safe customer-intent deduplication, owner-authenticated merchant or provider results, actual capture/refund, cross-JVM coherence, distributed consistency or failure recovery. React toggles are a deterministic explanation, not Java/JDBC/real bank execution. POL-01–POL-10 remain **UNRESOLVED** in the [business policy register](../docs/domain/CLUSTER_1_1_LESSON_1_1_5_DECISION_BACKLOG.md). ADR 0001 and ADR 0002 unchanged. No Lesson 1.1.12 work started.

**Immutable implementation freeze:** Academy 9f20fe6117247a6b1f1bbf91de87dc576645da92; Java ccd59f7806e7d4c14dedd05c652d6dadad57c173; Java final documentary c24e9ac3599ef73d6039c7b3f4fc8b2b27d2d036. Academy final documentary PR merge and final exact CI need separate verification.
