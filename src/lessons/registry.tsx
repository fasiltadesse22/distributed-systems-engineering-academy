/** Academy-authored lesson registry, topics and contextual lab anchors.
 * Canonical manuscripts remain content/lessons/*.md. These frozen topic IDs
 * and legacySection values are stable links even if prose or section order changes.
 * Sidebar metadata never imports a lesson UI. App eagerly resolves authored lesson\n * components from Vite's build-time glob to preserve synchronous deep links.
 * New authored lessons require ONE registry entry with reviewed topic/lab metadata.
 */
import manuscript1 from '../../content/lessons/1.1.1.md?raw';
import manuscript2 from '../../content/lessons/1.1.2.md?raw';
import manuscript3 from '../../content/lessons/1.1.3.md?raw';
import manuscript4 from '../../content/lessons/1.1.4.md?raw';
import manuscript5 from '../../content/lessons/1.1.5.md?raw';
import manuscript6 from '../../content/lessons/1.1.6.md?raw';
import manuscript7 from '../../content/lessons/1.1.7.md?raw';
import manuscript8 from '../../content/lessons/1.1.8.md?raw';
import manuscript9 from '../../content/lessons/1.1.9.md?raw';
import manuscript10 from '../../content/lessons/1.1.10.md?raw';
import manuscript11 from '../../content/lessons/1.1.11.md?raw';
import manuscript12 from '../../content/lessons/1.1.12.md?raw';

export type TopicAnchor = {readonly id:string;readonly heading:string;readonly nav:string;readonly legacySection?:number};
export type LabAnchor = {readonly id:string;readonly topicId:string;readonly marker:string;readonly label:string;readonly legacyAfterBlock:number};
export type AuthoredEntry = {
 readonly id:string;readonly chapter:string;readonly manuscript:string;
 readonly topics:readonly TopicAnchor[];readonly labs:readonly LabAnchor[];
 readonly componentPath:string;
};
export function parseCanonicalSections(markdown:string){
 return markdown.split(/(?=^## )/m).filter(part=>part.startsWith('## ')).map((part,index)=>{
   const newline=part.indexOf('\n'),heading=part.slice(3,newline).trim(),separator=heading.indexOf(' — ');
   return {index,stage:separator<0?'Study':heading.slice(0,separator),
     title:separator<0?heading:heading.slice(separator+3),body:part.slice(newline+1).trim(),heading};
 });
}
export const authoredLessonRegistry = {
 '1.1.1': {
  id:'1.1.1',chapter:'C1',manuscript:manuscript1,
  componentPath:'./lesson111/Lesson111.tsx',
  topics:[
   {
    "id": "start-with-the-business-not-the-architecture",
    "heading": "Orient — Start with the business, not the architecture",
    "nav": "Why the business comes first",
    "legacySection": 1
   },
   {
    "id": "actor-stakeholder-role-entity-and-service-are-not-synonyms",
    "heading": "Understand — Actor, stakeholder, role, entity, and service are not synonyms",
    "nav": "Actors, stakeholders & roles",
    "legacySection": 2
   },
   {
    "id": "goals-incentives-and-opposing-forces",
    "heading": "Understand — Goals, incentives, and opposing forces",
    "nav": "Goals & competing incentives",
    "legacySection": 3
   },
   {
    "id": "capabilities-use-cases-and-responsibility-boundaries",
    "heading": "Understand — Capabilities, use cases, and responsibility boundaries",
    "nav": "Capabilities & ownership",
    "legacySection": 4
   },
   {
    "id": "decision-rights-source-of-truth-and-observable-claims",
    "heading": "Understand — Decision rights, source of truth, and observable claims",
    "nav": "Who has decision authority?",
    "legacySection": 5
   },
   {
    "id": "build-and-challenge-the-authority-map",
    "heading": "Explore — Build and challenge the authority map",
    "nav": "Build the authority map",
    "legacySection": 6
   },
   {
    "id": "follow-a-complete-order-decision-journey",
    "heading": "Explore — Follow a complete order decision journey",
    "nav": "Follow an order decision",
    "legacySection": 7
   },
   {
    "id": "give-ownership-to-the-right-party",
    "heading": "Predict — Give ownership to the right party",
    "nav": "Assign the right decision owner",
    "legacySection": 8
   },
   {
    "id": "two-parties-claim-control-of-cancellation",
    "heading": "Diagnose — Two parties claim control of cancellation",
    "nav": "Investigate cancellation dispute",
    "legacySection": 9
   },
   {
    "id": "domain-discovery-artifacts-before-java",
    "heading": "Engineer — Domain discovery artifacts before Java",
    "nav": "Domain artifacts before Java",
    "legacySection": 10
   },
   {
    "id": "evidence-you-can-and-cannot-claim",
    "heading": "Verify — Evidence you can and cannot claim",
    "nav": "What counts as evidence?",
    "legacySection": 11
   },
   {
    "id": "communicate-at-multiple-engineering-levels",
    "heading": "Defend — Communicate at multiple engineering levels",
    "nav": "Defend the architecture",
    "legacySection": 12
   },
   {
    "id": "transfer-retrieval-and-mastery-gate",
    "heading": "Retain — Transfer, retrieval, and mastery gate",
    "nav": "Transfer & mastery check",
    "legacySection": 13
   }
  ],
  labs:[
   {
    "id": "lab-build-and-challenge-the-authority-map-1",
    "topicId": "build-and-challenge-the-authority-map",
    "marker": "The atlas compares your proposal with an **explicit illustrative baseline**, not with an eternal product rule.",
    "label": "Actor authority model",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-follow-a-complete-order-decision-journey-1",
    "topicId": "follow-a-complete-order-decision-journey",
    "marker": "Choose whether the restaurant accepts or rejects. Then choose whether the provider authorizes, declines, or le",
    "label": "Business workflow branches",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-give-ownership-to-the-right-party-1",
    "topicId": "give-ownership-to-the-right-party",
    "marker": "You should confidently distinguish: the customer placing a request; the restaurant accepting or rejecting fulf",
    "label": "Authority decision challenge",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-two-parties-claim-control-of-cancellation-3",
    "topicId": "two-parties-claim-control-of-cancellation",
    "marker": "In the interactive **Incident Caseboard**, choose which evidence to inspect and compare how it changes the pla",
    "label": "Cancellation evidence investigation",
    "legacyAfterBlock": 3
   },
   {
    "id": "lab-domain-discovery-artifacts-before-java-1",
    "topicId": "domain-discovery-artifacts-before-java",
    "marker": "The companion domain artifacts describe: actors and incentives; capability ownership; an actor/decision/fact a",
    "label": "Domain discovery source contract",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-evidence-you-can-and-cannot-claim-1",
    "topicId": "evidence-you-can-and-cannot-claim",
    "marker": "The authority table is a hypothesis that requires stakeholder review. A **consistent table** is not necessaril",
    "label": "Domain evidence limitations",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-communicate-at-multiple-engineering-levels-2",
    "topicId": "communicate-at-multiple-engineering-levels",
    "marker": "**Staff/Principal design challenge:** “Why not let Payment Service own the payment status?” Answer with scoped",
    "label": "Engineering communication practice",
    "legacyAfterBlock": 2
   },
   {
    "id": "lab-transfer-retrieval-and-mastery-gate-1",
    "topicId": "transfer-retrieval-and-mastery-gate",
    "marker": "Next, transfer the same reasoning to a **hotel reservation**. Guest requests a room; property inventory determ",
    "label": "Transfer reasoning exercise",
    "legacyAfterBlock": 1
   }
  ]
 },
 '1.1.2': {
  id:'1.1.2',chapter:'C1',manuscript:manuscript2,
  componentPath:'./lesson112/Lesson112.tsx',
  topics:[
   {
    "id": "the-business-question-behind-post-orders",
    "heading": "Orient — The business question behind POST /orders",
    "nav": "What does HTTP 201 mean?",
    "legacySection": 1
   },
   {
    "id": "capabilities-use-cases-user-stories-and-endpoints",
    "heading": "Understand — Capabilities, use cases, user stories and endpoints",
    "nav": "Capability vs use case vs API",
    "legacySection": 2
   },
   {
    "id": "formal-uc-001-structure-and-its-main-flow",
    "heading": "Understand — Formal UC-001 structure and its main flow",
    "nav": "UC-001: Eight-step request flow",
    "legacySection": 3
   },
   {
    "id": "preconditions-policy-guards-and-postconditions",
    "heading": "Understand — Preconditions, policy guards and postconditions",
    "nav": "Validation, guards & outcomes",
    "legacySection": 4
   },
   {
    "id": "alternative-flows-errors-and-ambiguous-outcomes",
    "heading": "Understand — Alternative flows, errors and ambiguous outcomes",
    "nav": "Error paths & unknown results",
    "legacySection": 5
   },
   {
    "id": "identity-price-provenance-and-durability-boundaries",
    "heading": "Understand — Identity, price provenance and durability boundaries",
    "nav": "IDs, pricing & durability",
    "legacySection": 6
   },
   {
    "id": "derive-a-use-case-from-actor-and-outcome",
    "heading": "Explore — Derive a use case from actor and outcome",
    "nav": "Find the real use-case boundary",
    "legacySection": 7
   },
   {
    "id": "branch-the-business-journey-without-fabricating-java-features",
    "heading": "Explore — Branch the business journey without fabricating Java features",
    "nav": "Compare business alternatives",
    "legacySection": 8
   },
   {
    "id": "derive-acceptance-criteria-and-tests",
    "heading": "Predict — Derive acceptance criteria and tests",
    "nav": "Acceptance criteria AC-01–07",
    "legacySection": 9
   },
   {
    "id": "source-linked-execution-and-architecture-decisions",
    "heading": "Engineer — Source-linked execution and architecture decisions",
    "nav": "Trace the Java implementation",
    "legacySection": 10
   },
   {
    "id": "evidence-hierarchy-and-actual-tests",
    "heading": "Verify — Evidence hierarchy and actual tests",
    "nav": "Tests & evidence hierarchy",
    "legacySection": 11
   },
   {
    "id": "201-but-the-restaurant-never-accepted",
    "heading": "Diagnose — 201 but the restaurant never accepted",
    "nav": "Investigate unconfirmed orders",
    "legacySection": 12
   },
   {
    "id": "staff-review-and-audience-adaptation",
    "heading": "Defend — Staff review and audience adaptation",
    "nav": "Defend design trade-offs",
    "legacySection": 13
   },
   {
    "id": "transfer-to-hotel-booking-and-inventory-reservation",
    "heading": "Retain — Transfer to hotel booking and inventory reservation",
    "nav": "Transfer to booking & inventory",
    "legacySection": 14
   }
  ],
  labs:[
   {
    "id": "lab-derive-a-use-case-from-actor-and-outcome-1",
    "topicId": "derive-a-use-case-from-actor-and-outcome",
    "marker": "When an actor's goal changes, the system boundary changes. A restaurant has authority to decide feasibility; t",
    "label": "Explore actor use cases",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-branch-the-business-journey-without-fabricating-java-features-1",
    "topicId": "branch-the-business-journey-without-fabricating-java-features",
    "marker": "The real Java test suite covers these distinct success and rejection paths, but the browser simulator does not",
    "label": "Predict real and conceptual outcomes",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-derive-acceptance-criteria-and-tests-2",
    "topicId": "derive-acceptance-criteria-and-tests",
    "marker": "In the Acceptance Explorer select a case, predict the status or business outcome, then reveal the Given/When/T",
    "label": "Explore acceptance criteria",
    "legacyAfterBlock": 2
   },
   {
    "id": "lab-source-linked-execution-and-architecture-decisions-3",
    "topicId": "source-linked-execution-and-architecture-decisions",
    "marker": "The interactive Execution Trace links each visible step to the **exact Java source at an immutable commit**. I",
    "label": "Trace the implemented Java source",
    "legacyAfterBlock": 3
   },
   {
    "id": "lab-evidence-hierarchy-and-actual-tests-1",
    "topicId": "evidence-hierarchy-and-actual-tests",
    "marker": "Compare evidence types. A deterministic React scenario engine makes a *prediction under declared assumptions*.",
    "label": "Verification evidence",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-201-but-the-restaurant-never-accepted-2",
    "topicId": "201-but-the-restaurant-never-accepted",
    "marker": "The Diagnosis Room lets you select evidence and a provisional hypothesis. Its clues are synthetic exercises; t",
    "label": "Incident diagnosis exercise",
    "legacyAfterBlock": 2
   },
   {
    "id": "lab-staff-review-and-audience-adaptation-3",
    "topicId": "staff-review-and-audience-adaptation",
    "marker": "Adversarial questions: Does HTTP 201 guarantee full business success? No. Is an X-Request-ID a deduplication k",
    "label": "Architecture review exercise",
    "legacyAfterBlock": 3
   },
   {
    "id": "lab-transfer-to-hotel-booking-and-inventory-reservation-1",
    "topicId": "transfer-to-hotel-booking-and-inventory-reservation",
    "marker": "Repeat for inventory reservation. “A customer submitted a request” is weaker than “the warehouse atomically re",
    "label": "Transfer and retain",
    "legacyAfterBlock": 1
   }
  ]
 },
 '1.1.3': {
  id:'1.1.3',chapter:'C1',manuscript:manuscript3,
  componentPath:'./lesson113/Lesson113.tsx',
  topics:[
   {
    "id": "a-customer-request-is-not-a-historical-fact",
    "heading": "Orient — A customer request is not a historical fact",
    "nav": "From request to historical fact",
    "legacySection": 1
   },
   {
    "id": "commands-express-intention-not-completed-state",
    "heading": "Understand — Commands express intention, not completed state",
    "nav": "What commands actually mean",
    "legacySection": 2
   },
   {
    "id": "design-command-contracts-around-business-ownership",
    "heading": "Understand — Design command contracts around business ownership",
    "nav": "Designing command contracts",
    "legacySection": 3
   },
   {
    "id": "a-decision-is-an-outcome-including-a-principled-rejection",
    "heading": "Understand — A decision is an outcome, including a principled rejection",
    "nav": "Decisions and rejection semantics",
    "legacySection": 4
   },
   {
    "id": "domain-facts-events-logs-and-messages-are-distinct",
    "heading": "Understand — Domain facts, events, logs and messages are distinct",
    "nav": "Domain facts vs event messages",
    "legacySection": 5
   },
   {
    "id": "acknowledgement-is-a-separate-claim-about-execution",
    "heading": "Understand — Acknowledgement is a separate claim about execution",
    "nav": "Acknowledgements and scope",
    "legacySection": 6
   },
   {
    "id": "failure-windows-and-the-uncertainty-timeline",
    "heading": "Understand — Failure windows and the uncertainty timeline",
    "nav": "Failure windows and ambiguity",
    "legacySection": 7
   },
   {
    "id": "duplicate-requests-correlation-and-idempotency",
    "heading": "Understand — Duplicate requests, correlation and idempotency",
    "nav": "Repeated commands and identity",
    "legacySection": 8
   },
   {
    "id": "different-actors-own-different-facts",
    "heading": "Understand — Different actors own different facts",
    "nav": "Restaurant and payment authority",
    "legacySection": 9
   },
   {
    "id": "classify-a-timeline-before-accepting-its-wording",
    "heading": "Explore — Classify a timeline before accepting its wording",
    "nav": "Classify commands and facts",
    "legacySection": 10
   },
   {
    "id": "four-branches-from-the-same-command-intention",
    "heading": "Predict — Four branches from the same command intention",
    "nav": "Predict five execution outcomes",
    "legacySection": 11
   },
   {
    "id": "trace-the-verified-java-implementation-line-by-line",
    "heading": "Engineer — Trace the verified Java implementation line by line",
    "nav": "Trace the new Java handler",
    "legacySection": 12
   },
   {
    "id": "which-results-were-actually-executed",
    "heading": "Verify — Which results were actually executed?",
    "nav": "Tests and evidence boundaries",
    "legacySection": 13
   },
   {
    "id": "success-appeared-but-no-corresponding-fact-can-be-found",
    "heading": "Diagnose — “Success” appeared but no corresponding fact can be found",
    "nav": "Diagnose a missing intake",
    "legacySection": 14
   },
   {
    "id": "explain-the-decision-at-four-levels",
    "heading": "Defend — Explain the decision at four levels",
    "nav": "Defend architectural choices",
    "legacySection": 15
   },
   {
    "id": "reconstruct-the-model-and-transfer-it",
    "heading": "Retain — Reconstruct the model and transfer it",
    "nav": "Transfer and mastery gate",
    "legacySection": 16
   }
  ],
  labs:[
   {
    "id": "lab-a-customer-request-is-not-a-historical-fact-2",
    "topicId": "a-customer-request-is-not-a-historical-fact",
    "marker": "The crucial direction of implication is **not reversible**. A valid PlaceOrder command does not imply an Order",
    "label": "Command, decision and fact boundaries",
    "legacyAfterBlock": 2
   },
   {
    "id": "lab-four-branches-from-the-same-command-intention-13",
    "topicId": "four-branches-from-the-same-command-intention",
    "marker": "The interactive **Command → Decision → Fact Explorer** below models these branches deterministically. It is no",
    "label": "Predict the command and local fact outcome",
    "legacyAfterBlock": 13
   }
  ]
 },
 '1.1.4': {
  id:'1.1.4',chapter:'C1',manuscript:manuscript4,
  componentPath:'./lesson114/Lesson114.tsx',
  topics:[
   {
    "id": "the-order-that-appeared-paid-without-a-payment",
    "heading": "Orient — The order that appeared paid without a payment",
    "nav": "Why identity and authority matter",
    "legacySection": 1
   },
   {
    "id": "identity-attributes-state-version-and-history-are-different-dimensions",
    "heading": "Understand — Identity, attributes, state, version and history are different dimensions",
    "nav": "Identity vs state and history",
    "legacySection": 2
   },
   {
    "id": "the-identity-vocabulary-order-customer-restaurant-attempt-and-observation",
    "heading": "Understand — The identity vocabulary: order, customer, restaurant, attempt and observation",
    "nav": "Order, customer and attempt IDs",
    "legacySection": 3
   },
   {
    "id": "natural-keys-surrogate-keys-namespaces-and-aliases",
    "heading": "Understand — Natural keys, surrogate keys, namespaces and aliases",
    "nav": "Natural keys, aliases and scopes",
    "legacySection": 4
   },
   {
    "id": "state-revision-immutable-history-and-the-cost-of-pretending-an-update-exists",
    "heading": "Understand — State revision, immutable history and the cost of pretending an update exists",
    "nav": "Versions and legitimate updates",
    "legacySection": 5
   },
   {
    "id": "authority-is-a-business-contract-not-a-database-location",
    "heading": "Understand — Authority is a business contract, not a database location",
    "nav": "Authority vs UI projections",
    "legacySection": 6
   },
   {
    "id": "one-orderid-multiple-payment-attempt-identities",
    "heading": "Explore — One OrderId, multiple payment-attempt identities",
    "nav": "Two attempts, one order",
    "legacySection": 7
   },
   {
    "id": "restaurant-aliases-repeated-callbacks-and-incorrect-identity-joins",
    "heading": "Explore — Restaurant aliases, repeated callbacks and incorrect identity joins",
    "nav": "Merchant aliases and callbacks",
    "legacySection": 8
   },
   {
    "id": "identity-changes-that-should-and-should-not-create-new-entities",
    "heading": "Predict — Identity changes that should and should not create new entities",
    "nav": "Predict identity changes",
    "legacySection": 9
   },
   {
    "id": "read-the-real-java-identity-boundary-from-http-to-local-fact",
    "heading": "Engineer — Read the real Java identity boundary from HTTP to local fact",
    "nav": "Trace the typed Java IDs",
    "legacySection": 10
   },
   {
    "id": "explain-the-architecture-choices-rejected-alternatives-and-next-forces",
    "heading": "Engineer — Explain the architecture choices, rejected alternatives and next forces",
    "nav": "Design trade-offs and triggers",
    "legacySection": 11
   },
   {
    "id": "identity-continuity-evidence-and-the-exact-limits-of-a-green-build",
    "heading": "Verify — Identity-continuity evidence and the exact limits of a green build",
    "nav": "Tests and identity evidence",
    "legacySection": 12
   },
   {
    "id": "customer-ui-says-paid-provider-receipt-says-otherwise",
    "heading": "Diagnose — Customer UI says paid, provider receipt says otherwise",
    "nav": "Diagnose a disputed Paid status",
    "legacySection": 13
   },
   {
    "id": "staff-level-design-review-identity-and-authority-without-premature-distribution",
    "heading": "Defend — Staff-level design review: identity and authority without premature distribution",
    "nav": "Defend ownership and continuity",
    "legacySection": 14
   },
   {
    "id": "explain-the-design-to-four-audiences",
    "heading": "Defend — Explain the design to four audiences",
    "nav": "Explain to four audiences",
    "legacySection": 15
   },
   {
    "id": "independent-transfer-retrieval-and-entry-gate-for-the-next-lesson",
    "heading": "Retain — Independent transfer, retrieval and entry gate for the next lesson",
    "nav": "Transfer and mastery gate",
    "legacySection": 16
   }
  ],
  labs:[
   {
    "id": "lab-the-order-that-appeared-paid-without-a-payment-3",
    "topicId": "the-order-that-appeared-paid-without-a-payment",
    "marker": "Our running example uses one order intake. A successful local \\`PlaceOrderCommand\\` produces a new \\`OrderId\\`",
    "label": "Identity and authority ownership",
    "legacyAfterBlock": 3
   },
   {
    "id": "lab-authority-is-a-business-contract-not-a-database-location-8",
    "topicId": "authority-is-a-business-contract-not-a-database-location",
    "marker": "These layers can disagree because an observation is delayed, a projection is stale, an identifier was joined i",
    "label": "Provider authority versus UI projection",
    "legacyAfterBlock": 8
   },
   {
    "id": "lab-identity-changes-that-should-and-should-not-create-new-entities-15",
    "topicId": "identity-changes-that-should-and-should-not-create-new-entities",
    "marker": "The current system treats two eligible POST executions as two creates and generates two different OrderIds. Th",
    "label": "Predict identity and authority consequences",
    "legacyAfterBlock": 15
   }
  ]
 },
 '1.1.5': {
  id:'1.1.5',chapter:'C1',manuscript:manuscript5,
  componentPath:'./lesson115/Lesson115.tsx',
  topics:[
   {
    "id": "the-customer-sees-one-journey-the-business-has-many-authorities",
    "heading": "Orient — The customer sees one journey; the business has many authorities",
    "nav": "One customer journey, many authorities",
    "legacySection": 1
   },
   {
    "id": "a-business-workflow-is-a-composition-not-a-call-chain",
    "heading": "Understand — A business workflow is a composition, not a call chain",
    "nav": "Workflow vs calls and state",
    "legacySection": 2
   },
   {
    "id": "actors-incentives-decision-rights-and-obligations",
    "heading": "Understand — Actors, incentives, decision rights and obligations",
    "nav": "Actors and business obligations",
    "legacySection": 3
   },
   {
    "id": "the-verified-java-boundary-and-an-illustrative-full-journey",
    "heading": "Understand — The verified Java boundary and an illustrative full journey",
    "nav": "Verified Java intake boundary",
    "legacySection": 4
   },
   {
    "id": "follow-the-connected-journey-across-swimlanes",
    "heading": "Explore — Follow the connected journey across swimlanes",
    "nav": "Follow the actor swimlane",
    "legacySection": 5
   },
   {
    "id": "compare-payment-first-and-acceptance-first-policies",
    "heading": "Understand — Compare payment-first and acceptance-first policies",
    "nav": "Payment and merchant ordering",
    "legacySection": 6
   },
   {
    "id": "scenario-a-a-successful-but-not-atomic-customer-journey",
    "heading": "Understand — Scenario A: a successful but not atomic customer journey",
    "nav": "Illustrative successful journey",
    "legacySection": 7
   },
   {
    "id": "scenario-b-paid-but-restaurant-rejected",
    "heading": "Understand — Scenario B: paid but restaurant rejected",
    "nav": "Captured payment, rejected merchant",
    "legacySection": 8
   },
   {
    "id": "scenario-c-accepted-then-cancellation-requested",
    "heading": "Understand — Scenario C: accepted then cancellation requested",
    "nav": "Accepted order, cancellation requested",
    "legacySection": 9
   },
   {
    "id": "scenario-d-preparation-already-started",
    "heading": "Understand — Scenario D: preparation already started",
    "nav": "Preparation as irreversible effect",
    "legacySection": 10
   },
   {
    "id": "scenario-e-refund-requested-without-confirmation",
    "heading": "Understand — Scenario E: refund requested without confirmation",
    "nav": "Refund not yet confirmed",
    "legacySection": 11
   },
   {
    "id": "scenario-f-partial-completion-and-conflicting-screens",
    "heading": "Understand — Scenario F: partial completion and conflicting screens",
    "nav": "Contradictory observations",
    "legacySection": 12
   },
   {
    "id": "timing-partial-completion-and-ambiguous-remote-results",
    "heading": "Understand — Timing, partial completion and ambiguous remote results",
    "nav": "Time, messages and unknowns",
    "legacySection": 13
   },
   {
    "id": "receipts-and-promises-what-exactly-was-acknowledged",
    "heading": "Understand — Receipts and promises: what exactly was acknowledged?",
    "nav": "Receipts and customer promises",
    "legacySection": 14
   },
   {
    "id": "delivery-handoff-is-not-the-end-of-preparation",
    "heading": "Understand — Delivery handoff is not the end of preparation",
    "nav": "Delivery and custody evidence",
    "legacySection": 15
   },
   {
    "id": "state-and-authority-overlay-independent-facts-one-customer-projection",
    "heading": "Explore — State and authority overlay: independent facts, one customer projection",
    "nav": "Milestone authority overlay",
    "legacySection": 16
   },
   {
    "id": "branching-scenario-studio-and-uncertain-outcomes",
    "heading": "Predict — Branching scenario studio and uncertain outcomes",
    "nav": "Predict workflow branches",
    "legacySection": 17
   },
   {
    "id": "link-the-complete-conceptual-story-to-actual-java-source",
    "heading": "Engineer — Link the complete conceptual story to actual Java source",
    "nav": "Trace the real Java boundary",
    "legacySection": 18
   },
   {
    "id": "evidence-hierarchy-and-falsifiable-narrative-review",
    "heading": "Verify — Evidence hierarchy and falsifiable narrative review",
    "nav": "What counts as evidence?",
    "legacySection": 19
   },
   {
    "id": "customer-confirmed-merchant-rejected-payment-receipt-present",
    "heading": "Diagnose — Customer confirmed, merchant rejected, payment receipt present",
    "nav": "Diagnose conflicting screens",
    "legacySection": 20
   },
   {
    "id": "explain-the-design-to-five-audiences",
    "heading": "Defend — Explain the design to five audiences",
    "nav": "Defend the engineering choices",
    "legacySection": 21
   },
   {
    "id": "independent-transfer-and-mastery-gate",
    "heading": "Retain — Independent transfer and mastery gate",
    "nav": "Transfer and mastery gate",
    "legacySection": 22
   }
  ],
  labs:[
   {
    "id": "lab-follow-the-connected-journey-across-swimlanes-1",
    "topicId": "follow-the-connected-journey-across-swimlanes",
    "marker": "A useful reading test is to freeze the journey after any arrow. Can you list exactly what is known, what remai",
    "label": "Connected actor workflow and branching authority",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-state-and-authority-overlay-independent-facts-one-customer-projection-1",
    "topicId": "state-and-authority-overlay-independent-facts-one-customer-projection",
    "marker": "For every milestone, record: actor; fact; stable identity; scope of authority; when the platform last observed",
    "label": "Milestone authority and customer projections",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-branching-scenario-studio-and-uncertain-outcomes-1",
    "topicId": "branching-scenario-studio-and-uncertain-outcomes",
    "marker": "A model-generated answer is not a real provider observation. It must be deterministic under its assumptions. I",
    "label": "Predict partial workflow outcomes",
    "legacyAfterBlock": 1
   }
  ]
 },
 '1.1.6': {
  id:'1.1.6',chapter:'C2',manuscript:manuscript6,
  componentPath:'./lesson116/Lesson116.tsx',
  topics:[
   {
    "id": "one-dinner-several-independent-answers",
    "heading": "Orient — One dinner, several independent answers",
    "nav": "One journey, several independent truths",
    "legacySection": 1
   },
   {
    "id": "a-state-machine-is-a-precise-transition-system",
    "heading": "Understand — A state machine is a precise transition system",
    "nav": "The state-transition decision",
    "legacySection": 2
   },
   {
    "id": "business-workflow-lifecycle-and-orchestration-are-different-objects",
    "heading": "Understand — Business workflow, lifecycle and orchestration are different objects",
    "nav": "Workflow versus lifecycle",
    "legacySection": 3
   },
   {
    "id": "identity-makes-state-transitions-belong-to-the-same-entity",
    "heading": "Understand — Identity makes state transitions belong to the same entity",
    "nav": "Identity across transitions",
    "legacySection": 4
   },
   {
    "id": "model-the-platform-owned-order-intake-lifecycle-first",
    "heading": "Understand — Model the platform-owned Order intake lifecycle first",
    "nav": "Platform Order intake lifecycle",
    "legacySection": 5
   },
   {
    "id": "model-the-independent-restaurantdecision-lifecycle",
    "heading": "Understand — Model the independent RestaurantDecision lifecycle",
    "nav": "RestaurantDecision lifecycle",
    "legacySection": 6
   },
   {
    "id": "model-one-paymentattempt-not-the-payment-status-of-the-order",
    "heading": "Understand — Model one PaymentAttempt, not \"the payment status of the order\"",
    "nav": "PaymentAttempt and uncertain results",
    "legacySection": 7
   },
   {
    "id": "side-by-side-state-machines-and-transition-provenance",
    "heading": "Explore — Side-by-side state machines and transition provenance",
    "nav": "Inspect three state graphs",
    "legacySection": 8
   },
   {
    "id": "cross-lifecycle-predicates-are-observations-not-shared-authority",
    "heading": "Understand — Cross-lifecycle predicates are observations, not shared authority",
    "nav": "Cross-lifecycle predicates",
    "legacySection": 9
   },
   {
    "id": "state-explosion-the-price-of-collapsing-independent-lives",
    "heading": "Understand — State explosion: the price of collapsing independent lives",
    "nav": "Why global states explode",
    "legacySection": 10
   },
   {
    "id": "independent-progress-without-imaginary-global-commit",
    "heading": "Predict — Independent progress without imaginary global commit",
    "nav": "Predict partial workflow progress",
    "legacySection": 11
   },
   {
    "id": "illegal-transitions-and-the-unchanged-state-contract",
    "heading": "Understand — Illegal transitions and the unchanged-state contract",
    "nav": "Illegal transitions preserve state",
    "legacySection": 12
   },
   {
    "id": "ordering-observation-times-and-competing-histories",
    "heading": "Understand — Ordering, observation times and competing histories",
    "nav": "Ordering and competing histories",
    "legacySection": 13
   },
   {
    "id": "the-unresolved-business-policy-register-constrains-model-claims",
    "heading": "Understand — The unresolved business policy register constrains model claims",
    "nav": "Unresolved POL-01–POL-10 rules",
    "legacySection": 14
   },
   {
    "id": "trace-the-real-single-deployable-java-evolution",
    "heading": "Engineer — Trace the real single-deployable Java evolution",
    "nav": "Trace actual Java domain code",
    "legacySection": 15
   },
   {
    "id": "a-table-of-assertions-not-vague-confidence",
    "heading": "Verify — A table of assertions, not vague confidence",
    "nav": "Exhaustive verification and limits",
    "legacySection": 16
   },
   {
    "id": "why-the-order-says-refunded-but-the-merchant-says-rejected",
    "heading": "Diagnose — Why the order says REFUNDED but the merchant says REJECTED",
    "nav": "Diagnose a false Refunded status",
    "legacySection": 17
   },
   {
    "id": "communicate-boundaries-at-senior-and-staff-levels",
    "heading": "Defend — Communicate boundaries at Senior and Staff levels",
    "nav": "Defend lifecycle boundaries",
    "legacySection": 18
   },
   {
    "id": "rebuild-the-model-and-transfer-it-to-another-domain",
    "heading": "Retain — Rebuild the model and transfer it to another domain",
    "nav": "Transfer and mastery gate",
    "legacySection": 19
   }
  ],
  labs:[
   {
    "id": "lab-side-by-side-state-machines-and-transition-provenance-1",
    "topicId": "side-by-side-state-machines-and-transition-provenance",
    "marker": "Select any edge. The inspector should reveal its **source state, requested action, necessary evidence, respons",
    "label": "Side-by-side independent lifecycle graphs and authority inspector",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-cross-lifecycle-predicates-are-observations-not-shared-authority-1",
    "topicId": "cross-lifecycle-predicates-are-observations-not-shared-authority",
    "marker": "Suppose the first predicate is true. The workflow may have progressed financially but not operationally. Wheth",
    "label": "Workflow overlay across Order, RestaurantDecision and PaymentAttempt",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-independent-progress-without-imaginary-global-commit-1",
    "topicId": "independent-progress-without-imaginary-global-commit",
    "marker": "Now change only the merchant decision to REJECTED and payment to REFUND_PENDING after a hypothetical capture. ",
    "label": "Predict independent state progress and unresolved effects",
    "legacyAfterBlock": 1
   }
  ]
 },
 '1.1.7': {
  id:'1.1.7',chapter:'C2',manuscript:manuscript7,
  componentPath:'./lesson117/Lesson117.tsx',
  topics:[
   {
    "id": "a-syntactically-valid-command-that-is-business-illegal",
    "heading": "Orient — A syntactically valid command that is business-illegal",
    "nav": "A valid but business-illegal command",
    "legacySection": 1
   },
   {
    "id": "six-boundaries-hidden-inside-the-word-valid",
    "heading": "Understand — Six boundaries hidden inside the word “valid”",
    "nav": "Six boundaries of validity",
    "legacySection": 2
   },
   {
    "id": "input-validation-is-not-a-transition-guard",
    "heading": "Understand — Input validation is not a transition guard",
    "nav": "Input validation versus state guards",
    "legacySection": 3
   },
   {
    "id": "authentication-authorization-and-business-fact-authority",
    "heading": "Understand — Authentication, authorization and business fact authority",
    "nav": "Authentication and business authority",
    "legacySection": 4
   },
   {
    "id": "preconditions-postconditions-and-invariants-have-different-scopes",
    "heading": "Understand — Preconditions, postconditions and invariants have different scopes",
    "nav": "Preconditions, postconditions, invariants",
    "legacySection": 5
   },
   {
    "id": "build-a-total-transition-decision-function",
    "heading": "Understand — Build a total transition decision function",
    "nav": "Total and explicit decision results",
    "legacySection": 6
   },
   {
    "id": "preserve-identity-and-actor-scope-through-every-result",
    "heading": "Understand — Preserve identity and actor scope through every result",
    "nav": "Identity and actor-scope rules",
    "legacySection": 7
   },
   {
    "id": "state-only-guards-versus-context-dependent-guards",
    "heading": "Understand — State-only guards versus context-dependent guards",
    "nav": "State-only versus contextual guards",
    "legacySection": 8
   },
   {
    "id": "reconcile-blueprint-placed-with-actual-java-requested-and-pending",
    "heading": "Understand — Reconcile blueprint PLACED with actual Java REQUESTED and PENDING",
    "nav": "Mapping PLACED to actual Java states",
    "legacySection": 9
   },
   {
    "id": "trace-the-illustrative-accept-command-across-eleven-guards",
    "heading": "Explore — Trace the illustrative ACCEPT command across eleven guards",
    "nav": "Trace eleven merchant guards",
    "legacySection": 10
   },
   {
    "id": "accepting-an-already-rejected-decision-must-remain-rejected",
    "heading": "Understand — Accepting an already rejected decision must remain rejected",
    "nav": "Accept after rejection is illegal",
    "legacySection": 11
   },
   {
    "id": "trying-to-prepare-food-before-merchant-acceptance",
    "heading": "Understand — Trying to prepare food before merchant acceptance",
    "nav": "Preparation before acceptance",
    "legacySection": 12
   },
   {
    "id": "attempting-completion-before-preparation",
    "heading": "Understand — Attempting completion before preparation",
    "nav": "Completion before preparation",
    "legacySection": 13
   },
   {
    "id": "derive-total-decision-tables-rather-than-ad-hoc-if-statements",
    "heading": "Explore — Derive total decision tables rather than ad hoc if statements",
    "nav": "Total decision tables",
    "legacySection": 14
   },
   {
    "id": "guard-ordering-first-failure-and-information-disclosure",
    "heading": "Understand — Guard ordering, first failure and information disclosure",
    "nav": "Guard ordering and error disclosure",
    "legacySection": 15
   },
   {
    "id": "side-effect-free-rejection-and-legitimate-fact-emission",
    "heading": "Understand — Side-effect-free rejection and legitimate fact emission",
    "nav": "No mutation, no success fact",
    "legacySection": 16
   },
   {
    "id": "a-passing-pure-guard-is-not-a-persistence-commit",
    "heading": "Understand — A passing pure guard is not a persistence commit",
    "nav": "Passing guard versus persistence commit",
    "legacySection": 17
   },
   {
    "id": "stale-states-conflicting-observations-and-commit-time-checks",
    "heading": "Understand — Stale states, conflicting observations and commit-time checks",
    "nav": "Stale states and TOCTOU races",
    "legacySection": 18
   },
   {
    "id": "cross-lifecycle-guards-require-independent-evidence",
    "heading": "Understand — Cross-lifecycle guards require independent evidence",
    "nav": "Cross-lifecycle evidence and policy",
    "legacySection": 19
   },
   {
    "id": "change-inputs-in-the-live-guard-inspector",
    "heading": "Explore — Change inputs in the live guard inspector",
    "nav": "Manipulate the guard inspector",
    "legacySection": 20
   },
   {
    "id": "before-after-fact-no-fact-and-the-counterexample-discipline",
    "heading": "Predict — Before/after, fact/no-fact and the counterexample discipline",
    "nav": "Predict legality and fact scope",
    "legacySection": 21
   },
   {
    "id": "trace-the-real-java-evaluator-and-application-outcomes",
    "heading": "Engineer — Trace the real Java evaluator and application outcomes",
    "nav": "Trace actual Java implementation",
    "legacySection": 22
   },
   {
    "id": "derive-executable-tests-from-rules-not-controller-responses",
    "heading": "Verify — Derive executable tests from rules, not controller responses",
    "nav": "Table-derived Java and browser tests",
    "legacySection": 23
   },
   {
    "id": "illegal-acceptance-missing-guard-stale-state-or-adapter-mapping",
    "heading": "Diagnose — Illegal acceptance: missing guard, stale state or adapter mapping?",
    "nav": "Diagnose illegal acceptance",
    "legacySection": 24
   },
   {
    "id": "a-staff-reviewer-proposes-an-exception-policy",
    "heading": "Defend — A Staff reviewer proposes an exception policy",
    "nav": "Revise an exception policy",
    "legacySection": 25
   },
   {
    "id": "rebuild-the-table-and-transfer-the-mechanism",
    "heading": "Retain — Rebuild the table and transfer the mechanism",
    "nav": "Transfer and mastery gate",
    "legacySection": 26
   }
  ],
  labs:[
   {
    "id": "lab-trace-the-illustrative-accept-command-across-eleven-guards-1",
    "topicId": "trace-the-illustrative-accept-command-across-eleven-guards",
    "marker": "The sequence begins with **IDENTITY_ORDER**: does the target command refer to the same OrderId as the decision",
    "label": "Guarded merchant and preparation transitions with actor and evidence controls",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-derive-total-decision-tables-rather-than-ad-hoc-if-statements-1",
    "topicId": "derive-total-decision-tables-rather-than-ad-hoc-if-statements",
    "marker": "| State before | ACCEPT | REJECT | Meaning | |---|---|---|---| | PENDING | Candidate ACCEPTED | Candidate REJE",
    "label": "Total state-and-action decision tables",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-a-passing-pure-guard-is-not-a-persistence-commit-1",
    "topicId": "a-passing-pure-guard-is-not-a-persistence-commit",
    "marker": "The exact commit point depends on storage semantics. For a local database aggregate, a typical approach would ",
    "label": "Pure decision, persistence commit and authoritative fact boundary",
    "legacyAfterBlock": 1
   },
   {
    "id": "lab-before-after-fact-no-fact-and-the-counterexample-discipline-1",
    "topicId": "before-after-fact-no-fact-and-the-counterexample-discipline",
    "marker": "Consider an authenticated merchant operator for the correct restaurant whose source evidence assumption is fal",
    "label": "Predict before reveal business legality",
    "legacyAfterBlock": 1
   }
  ]
 },
 '1.1.8': {
  id:'1.1.8',chapter:'C2',manuscript:manuscript8,
  componentPath:'./lesson118/Lesson118.tsx',
  topics:[
  {
    "id": "the-charge-that-did-not-disappear",
    "heading": "Orient — The charge that did not disappear",
    "nav": "The charge that did not disappear",
    "legacySection": 1
  },
  {
    "id": "learning-contract-and-explicit-nonimplementation",
    "heading": "Orient — Learning contract and explicit nonimplementation",
    "nav": "Learning contract and explicit nonimplementation",
    "legacySection": 2
  },
  {
    "id": "state-closure-is-not-effect-erasure",
    "heading": "Understand — State closure is not effect erasure",
    "nav": "State closure is not effect erasure",
    "legacySection": 3
  },
  {
    "id": "terminal-state-is-local-to-a-lifecycle",
    "heading": "Understand — Terminal state is local to a lifecycle",
    "nav": "Terminal state is local to a lifecycle",
    "legacySection": 4
  },
  {
    "id": "four-operations-often-called-undo",
    "heading": "Understand — Four operations often called undo",
    "nav": "Four operations often called undo",
    "legacySection": 5
  },
  {
    "id": "reversibility-depends-on-the-effect-boundary",
    "heading": "Understand — Reversibility depends on the effect boundary",
    "nav": "Reversibility depends on the effect boundary",
    "legacySection": 6
  },
  {
    "id": "separate-order-merchant-payment-and-kitchen-facts",
    "heading": "Understand — Separate order, merchant, payment and kitchen facts",
    "nav": "Separate order, merchant, payment and kitchen facts",
    "legacySection": 7
  },
  {
    "id": "compensation-adds-a-fact-instead-of-rewriting-history",
    "heading": "Understand — Compensation adds a fact instead of rewriting history",
    "nav": "Compensation adds a fact instead of rewriting history",
    "legacySection": 8
  },
  {
    "id": "refund-is-not-a-negative-capture",
    "heading": "Understand — Refund is not a negative capture",
    "nav": "Refund is not a negative capture",
    "legacySection": 9
  },
  {
    "id": "physical-and-informational-effects-resist-erasure",
    "heading": "Understand — Physical and informational effects resist erasure",
    "nav": "Physical and informational effects resist erasure",
    "legacySection": 10
  },
  {
    "id": "cancellation-eligibility-is-a-policy-decision",
    "heading": "Understand — Cancellation eligibility is a policy decision",
    "nav": "Cancellation eligibility is a policy decision",
    "legacySection": 11
  },
  {
    "id": "unknown-outcomes-require-reconciliation-not-guessing",
    "heading": "Understand — Unknown outcomes require reconciliation, not guessing",
    "nav": "Unknown outcomes require reconciliation, not guessing",
    "legacySection": 12
  },
  {
    "id": "correction-preserves-original-and-corrected-evidence",
    "heading": "Understand — Correction preserves original and corrected evidence",
    "nav": "Correction preserves original and corrected evidence",
    "legacySection": 13
  },
  {
    "id": "audit-trail-links-identities-causes-times-and-sources",
    "heading": "Understand — Audit trail links identities, causes, times and sources",
    "nav": "Audit trail links identities, causes, times and sources",
    "legacySection": 14
  },
  {
    "id": "closure-and-recovery-are-separate-obligations",
    "heading": "Understand — Closure and recovery are separate obligations",
    "nav": "Closure and recovery are separate obligations",
    "legacySection": 15
  },
  {
    "id": "a-decision-tree-for-reversal-compensation-and-escalation",
    "heading": "Explore — A decision tree for reversal compensation and escalation",
    "nav": "A decision tree for reversal compensation and escalation",
    "legacySection": 16
  },
  {
    "id": "trace-an-unpaid-draft-and-a-captured-payment",
    "heading": "Explore — Trace an unpaid draft and a captured payment",
    "nav": "Trace an unpaid draft and a captured payment",
    "legacySection": 17
  },
  {
    "id": "trace-consumed-ingredients-and-an-already-delivered-notification",
    "heading": "Explore — Trace consumed ingredients and an already delivered notification",
    "nav": "Trace consumed ingredients and an already delivered notification",
    "legacySection": 18
  },
  {
    "id": "classify-six-effect-histories-before-reveal",
    "heading": "Predict — Classify six effect histories before reveal",
    "nav": "Classify six effect histories before reveal",
    "legacySection": 19
  },
  {
    "id": "map-conceptual-effects-to-the-existing-java-boundary",
    "heading": "Engineer — Map conceptual effects to the existing Java boundary",
    "nav": "Map conceptual effects to the existing Java boundary",
    "legacySection": 20
  },
  {
    "id": "design-a-conceptual-effect-and-obligation-ledger",
    "heading": "Engineer — Design a conceptual effect and obligation ledger",
    "nav": "Design a conceptual effect and obligation ledger",
    "legacySection": 21
  },
  {
    "id": "design-policy-examples-counterexamples-and-tests",
    "heading": "Verify — Design policy examples counterexamples and tests",
    "nav": "Design policy examples counterexamples and tests",
    "legacySection": 22
  },
  {
    "id": "database-unpaid-provider-charged",
    "heading": "Diagnose — Database unpaid provider charged",
    "nav": "Database unpaid provider charged",
    "legacySection": 23
  },
  {
    "id": "a-staff-reviewer-proposes-to-reset-the-state",
    "heading": "Defend — A Staff reviewer proposes to reset the state",
    "nav": "A Staff reviewer proposes to reset the state",
    "legacySection": 24
  },
  {
    "id": "transfer-to-banking-booking-and-inventory",
    "heading": "Retain — Transfer to banking booking and inventory",
    "nav": "Transfer to banking booking and inventory",
    "legacySection": 25
  },
  {
    "id": "active-recall-and-mastery-gate",
    "heading": "Retain — Active recall and mastery gate",
    "nav": "Active recall and mastery gate",
    "legacySection": 26
  }
],
  labs:[
  {
    "id": "lab-undo-decision-tree",
    "topicId": "a-decision-tree-for-reversal-compensation-and-escalation",
    "marker": "Use the following decision process for each",
    "label": "Undo-versus-compensate decision tree and effect inspector",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-effect-facts-timeline",
    "topicId": "trace-consumed-ingredients-and-an-already-delivered-notification",
    "marker": "**Trace C: kitchen work.**",
    "label": "Before/after business facts and forward-remedy timeline",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-undo-predict",
    "topicId": "classify-six-effect-histories-before-reveal",
    "marker": "Work through these cases without reading",
    "label": "Predict correction, reversal, compensation, reconciliation or escalation",
    "legacyAfterBlock": 1
  }
]
 },
 '1.1.9': {
  id:'1.1.9',chapter:'C2',manuscript:manuscript9,
  componentPath:'./lesson119/Lesson119.tsx',
  topics:[
  {
    "id": "a-successful-order-is-not-a-single-status",
    "heading": "Orient — A successful order is not a single status",
    "nav": "A successful order is not a single status",
    "legacySection": 1
  },
  {
    "id": "exact-objectives-prerequisites-and-boundaries",
    "heading": "Orient — Exact objectives, prerequisites and boundaries",
    "nav": "Exact objectives, prerequisites and boundaries",
    "legacySection": 2
  },
  {
    "id": "five-independent-views-of-one-journey",
    "heading": "Understand — Five independent views of one journey",
    "nav": "Five independent views of one journey",
    "legacySection": 3
  },
  {
    "id": "authority-and-evidence-are-not-status-strings",
    "heading": "Understand — Authority and evidence are not status strings",
    "nav": "Authority and evidence are not status strings",
    "legacySection": 4
  },
  {
    "id": "the-policy-register-is-part-of-the-execution-semantics",
    "heading": "Understand — The policy register is part of the execution semantics",
    "nav": "The policy register is part of the execution semantics",
    "legacySection": 5
  },
  {
    "id": "the-product-state-machine-and-transition-predicate",
    "heading": "Understand — The product state machine and transition predicate",
    "nav": "The product state machine and transition predicate",
    "legacySection": 6
  },
  {
    "id": "the-payment-state-machine-is-an-attempt-not-a-receipt",
    "heading": "Understand — The payment state machine is an attempt, not a receipt",
    "nav": "The payment state machine is an attempt, not a receipt",
    "legacySection": 7
  },
  {
    "id": "merchant-decision-is-independent-and-one-shot",
    "heading": "Understand — Merchant decision is independent and one-shot",
    "nav": "Merchant decision is independent and one-shot",
    "legacySection": 8
  },
  {
    "id": "accepted-but-unpaid-is-a-first-class-partial-state",
    "heading": "Understand — Accepted but unpaid is a first-class partial state",
    "nav": "Accepted but unpaid is a first-class partial state",
    "legacySection": 9
  },
  {
    "id": "rejected-but-paid-requires-a-distinct-financial-obligation",
    "heading": "Understand — Rejected but paid requires a distinct financial obligation",
    "nav": "Rejected but paid requires a distinct financial obligation",
    "legacySection": 10
  },
  {
    "id": "cancellation-request-is-not-cancellation-approval",
    "heading": "Understand — Cancellation request is not cancellation approval",
    "nav": "Cancellation request is not cancellation approval",
    "legacySection": 11
  },
  {
    "id": "preparation-and-irreversible-work-change-eligibility",
    "heading": "Understand — Preparation and irreversible work change eligibility",
    "nav": "Preparation and irreversible work change eligibility",
    "legacySection": 12
  },
  {
    "id": "completion-must-not-conceal-missing-delivery-evidence",
    "heading": "Understand — Completion must not conceal missing delivery evidence",
    "nav": "Completion must not conceal missing delivery evidence",
    "legacySection": 13
  },
  {
    "id": "policy-selection-changes-the-reachable-paths",
    "heading": "Understand — Policy selection changes the reachable paths",
    "nav": "Policy selection changes the reachable paths",
    "legacySection": 14
  },
  {
    "id": "the-local-commit-boundary-is-narrower-than-the-business-boundary",
    "heading": "Understand — The local commit boundary is narrower than the business boundary",
    "nav": "The local commit boundary is narrower than the business boundary",
    "legacySection": 15
  },
  {
    "id": "immutable-histories-and-source-classifications",
    "heading": "Understand — Immutable histories and source classifications",
    "nav": "Immutable histories and source classifications",
    "legacySection": 16
  },
  {
    "id": "three-synchronized-states-and-their-guard-dependencies",
    "heading": "Explore — Three synchronized states and their guard dependencies",
    "nav": "Three synchronized states and their guard dependencies",
    "legacySection": 17
  },
  {
    "id": "an-accepted-but-unpaid-trace-from-intake-to-exception",
    "heading": "Explore — An accepted-but-unpaid trace from intake to exception",
    "nav": "An accepted-but-unpaid trace from intake to exception",
    "legacySection": 18
  },
  {
    "id": "a-rejected-but-paid-trace-with-forward-compensation",
    "heading": "Explore — A rejected-but-paid trace with forward compensation",
    "nav": "A rejected-but-paid trace with forward compensation",
    "legacySection": 19
  },
  {
    "id": "payment-after-cancellation-and-the-limits-of-local-ordering",
    "heading": "Explore — Payment after cancellation and the limits of local ordering",
    "nav": "Payment after cancellation and the limits of local ordering",
    "legacySection": 20
  },
  {
    "id": "cancellation-while-kitchen-work-starts",
    "heading": "Explore — Cancellation while kitchen work starts",
    "nav": "Cancellation while kitchen work starts",
    "legacySection": 21
  },
  {
    "id": "before-revealing-a-composed-outcome",
    "heading": "Predict — Before revealing a composed outcome",
    "nav": "Before revealing a composed outcome",
    "legacySection": 22
  },
  {
    "id": "trace-the-actual-spring-application-end-to-end",
    "heading": "Engineer — Trace the actual Spring application end to end",
    "nav": "Trace the actual Spring application end to end",
    "legacySection": 23
  },
  {
    "id": "a-deterministic-provider-double-and-evidence-contract",
    "heading": "Engineer — A deterministic provider double and evidence contract",
    "nav": "A deterministic provider double and evidence contract",
    "legacySection": 24
  },
  {
    "id": "commit-a-session-without-mutating-the-order-aggregate",
    "heading": "Engineer — Commit a session without mutating the order aggregate",
    "nav": "Commit a session without mutating the order aggregate",
    "legacySection": 25
  },
  {
    "id": "normal-path-rejection-and-partial-state-test-contracts",
    "heading": "Verify — Normal path, rejection and partial-state test contracts",
    "nav": "Normal path, rejection and partial-state test contracts",
    "legacySection": 26
  },
  {
    "id": "fault-injection-races-and-unsupported-guarantees",
    "heading": "Verify — Fault injection, races and unsupported guarantees",
    "nav": "Fault injection, races and unsupported guarantees",
    "legacySection": 27
  },
  {
    "id": "i-was-charged-but-the-restaurant-rejected",
    "heading": "Diagnose — “I was charged, but the restaurant rejected”",
    "nav": "“I was charged, but the restaurant rejected”",
    "legacySection": 28
  },
  {
    "id": "staff-review-of-orchestration-and-premature-distribution",
    "heading": "Defend — Staff review of orchestration and premature distribution",
    "nav": "Staff review of orchestration and premature distribution",
    "legacySection": 29
  },
  {
    "id": "transfer-the-composition-mechanism-to-other-domains",
    "heading": "Retain — Transfer the composition mechanism to other domains",
    "nav": "Transfer the composition mechanism to other domains",
    "legacySection": 30
  },
  {
    "id": "active-recall-decision-table-and-mastery-gate",
    "heading": "Retain — Active recall, decision table and mastery gate",
    "nav": "Active recall, decision table and mastery gate",
    "legacySection": 31
  }
],
  labs:[
  {
    "id": "lab-composition-synchronized",
    "topicId": "three-synchronized-states-and-their-guard-dependencies",
    "marker": "In the synchronized lifecycle inspector, choose",
    "label": "Three synchronized lifecycle states and cross-guard inspector",
    "legacyAfterBlock": 0
  },
  {
    "id": "lab-composition-sequence",
    "topicId": "a-rejected-but-paid-trace-with-forward-compensation",
    "marker": "The sequence explorer switches between happy and failure paths",
    "label": "Happy and exceptional sequence with source-fact history",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-composition-predict",
    "topicId": "before-revealing-a-composed-outcome",
    "marker": "In the prediction exercise, commit to one outcome",
    "label": "Predict cross-lifecycle legal decisions before reveal",
    "legacyAfterBlock": 1
  }
]
 },
 '1.1.10': {
  id:'1.1.10',chapter:'C2',manuscript:manuscript10,
  componentPath:'./lesson1110/Lesson1110.tsx',
  topics:[
  {
    "id": "the-surprising-design-goal-is-to-avoid-inventing-a-network",
    "heading": "Orient — The surprising design goal is to avoid inventing a network",
    "nav": "The surprising design goal is to avoid inventing a network",
    "legacySection": 1
  },
  {
    "id": "learning-contract-prerequisites-and-non-goals",
    "heading": "Orient — Learning contract, prerequisites and non-goals",
    "nav": "Learning contract, prerequisites and non-goals",
    "legacySection": 2
  },
  {
    "id": "a-business-actor-is-not-a-bounded-context-module-or-service",
    "heading": "Understand — A business actor is not a bounded context, module or service",
    "nav": "A business actor is not a bounded context, module or service",
    "legacySection": 3
  },
  {
    "id": "four-boundaries-that-engineers-routinely-confuse",
    "heading": "Understand — Four boundaries that engineers routinely confuse",
    "nav": "Four boundaries that engineers routinely confuse",
    "legacySection": 4
  },
  {
    "id": "real-application-evidence-comes-before-speculative-boxes",
    "heading": "Understand — Real application evidence comes before speculative boxes",
    "nav": "Real application evidence comes before speculative boxes",
    "legacySection": 5
  },
  {
    "id": "walk-the-real-intake-sequence-call-by-call",
    "heading": "Understand — Walk the real intake sequence call by call",
    "nav": "Walk the real intake sequence call by call",
    "legacySection": 6
  },
  {
    "id": "the-difference-between-a-method-boundary-and-a-commit-boundary",
    "heading": "Understand — The difference between a method boundary and a commit boundary",
    "nav": "The difference between a method boundary and a commit boundary",
    "legacySection": 7
  },
  {
    "id": "semantic-ownership-and-the-coordination-temptation",
    "heading": "Understand — Semantic ownership and the coordination temptation",
    "nav": "Semantic ownership and the coordination temptation",
    "legacySection": 8
  },
  {
    "id": "interfaces-are-useful-seams-not-services-in-disguise",
    "heading": "Understand — Interfaces are useful seams, not services in disguise",
    "nav": "Interfaces are useful seams, not services in disguise",
    "legacySection": 9
  },
  {
    "id": "modularity-means-change-containment-not-package-decoration",
    "heading": "Understand — Modularity means change containment, not package decoration",
    "nav": "Modularity means change containment, not package decoration",
    "legacySection": 10
  },
  {
    "id": "a-local-restaurant-decision-called-twice",
    "heading": "Understand — A local restaurant decision called twice",
    "nav": "A local restaurant decision called twice",
    "legacySection": 11
  },
  {
    "id": "what-changes-when-the-same-command-becomes-remote",
    "heading": "Understand — What changes when the same command becomes remote",
    "nav": "What changes when the same command becomes remote",
    "legacySection": 12
  },
  {
    "id": "remote-reads-bring-subtle-problems-too",
    "heading": "Understand — Remote reads bring subtle problems too",
    "nav": "Remote reads bring subtle problems too",
    "legacySection": 13
  },
  {
    "id": "remote-boundaries-create-new-forms-of-latency",
    "heading": "Understand — Remote boundaries create new forms of latency",
    "nav": "Remote boundaries create new forms of latency",
    "legacySection": 14
  },
  {
    "id": "timeout-is-not-proof-of-business-failure",
    "heading": "Understand — Timeout is not proof of business failure",
    "nav": "Timeout is not proof of business failure",
    "legacySection": 15
  },
  {
    "id": "cross-boundary-invariants-become-coordination-obligations",
    "heading": "Understand — Cross-boundary invariants become coordination obligations",
    "nav": "Cross-boundary invariants become coordination obligations",
    "legacySection": 16
  },
  {
    "id": "local-code-changes-may-solve-coupling-before-network-extraction",
    "heading": "Understand — Local code changes may solve coupling before network extraction",
    "nav": "Local code changes may solve coupling before network extraction",
    "legacySection": 17
  },
  {
    "id": "extracting-a-service-changes-who-owns-data-and-incidents",
    "heading": "Understand — Extracting a service changes who owns data and incidents",
    "nav": "Extracting a service changes who owns data and incidents",
    "legacySection": 18
  },
  {
    "id": "current-dependency-graph-and-candidate-seams",
    "heading": "Explore — Current dependency graph and candidate seams",
    "nav": "Current dependency graph and candidate seams",
    "legacySection": 19
  },
  {
    "id": "commit-timeline-for-actual-intake-and-hypothetical-extraction",
    "heading": "Explore — Commit timeline for actual intake and hypothetical extraction",
    "nav": "Commit timeline for actual intake and hypothetical extraction",
    "legacySection": 20
  },
  {
    "id": "three-alternative-topologies-one-business-workflow",
    "heading": "Explore — Three alternative topologies, one business workflow",
    "nav": "Three alternative topologies, one business workflow",
    "legacySection": 21
  },
  {
    "id": "a-duplicated-decision-after-a-lost-response",
    "heading": "Explore — A duplicated decision after a lost response",
    "nav": "A duplicated decision after a lost response",
    "legacySection": 22
  },
  {
    "id": "choose-a-boundary-before-seeing-the-trade-off",
    "heading": "Predict — Choose a boundary before seeing the trade-off",
    "nav": "Choose a boundary before seeing the trade-off",
    "legacySection": 23
  },
  {
    "id": "build-the-ownership-and-dependency-table-from-source",
    "heading": "Engineer — Build the ownership and dependency table from source",
    "nav": "Build the ownership and dependency table from source",
    "legacySection": 24
  },
  {
    "id": "derive-a-minimal-no-split-architecture-decision",
    "heading": "Engineer — Derive a minimal no-split architecture decision",
    "nav": "Derive a minimal no-split architecture decision",
    "legacySection": 25
  },
  {
    "id": "write-a-falsifiable-extraction-hypothesis",
    "heading": "Engineer — Write a falsifiable extraction hypothesis",
    "nav": "Write a falsifiable extraction hypothesis",
    "legacySection": 26
  },
  {
    "id": "design-boundaries-that-carry-semantic-contracts",
    "heading": "Engineer — Design boundaries that carry semantic contracts",
    "nav": "Design boundaries that carry semantic contracts",
    "legacySection": 27
  },
  {
    "id": "what-architectural-tests-can-and-cannot-prove",
    "heading": "Verify — What architectural tests can and cannot prove",
    "nav": "What architectural tests can and cannot prove",
    "legacySection": 28
  },
  {
    "id": "turn-counterfactual-failure-into-a-future-test-plan",
    "heading": "Verify — Turn counterfactual failure into a future test plan",
    "nav": "Turn counterfactual failure into a future test plan",
    "legacySection": 29
  },
  {
    "id": "is-shared-code-actually-the-problem",
    "heading": "Diagnose — Is shared code actually the problem?",
    "nav": "Is shared code actually the problem?",
    "legacySection": 30
  },
  {
    "id": "a-proposed-merchant-http-api-is-called-twice",
    "heading": "Diagnose — A proposed merchant HTTP API is called twice",
    "nav": "A proposed merchant HTTP API is called twice",
    "legacySection": 31
  },
  {
    "id": "why-not-launch-three-services-on-day-one",
    "heading": "Defend — Why not launch three services on day one?",
    "nav": "Why not launch three services on day one?",
    "legacySection": 32
  },
  {
    "id": "present-a-quantified-future-decision-without-fabricated-data",
    "heading": "Defend — Present a quantified future decision without fabricated data",
    "nav": "Present a quantified future decision without fabricated data",
    "legacySection": 33
  },
  {
    "id": "transfer-no-split-reasoning-to-banking-and-reservations",
    "heading": "Retain — Transfer no-split reasoning to banking and reservations",
    "nav": "Transfer no-split reasoning to banking and reservations",
    "legacySection": 34
  },
  {
    "id": "retrieval-practice-and-staff-level-mastery-gate",
    "heading": "Retain — Retrieval practice and Staff-level mastery gate",
    "nav": "Retrieval practice and Staff-level mastery gate",
    "legacySection": 35
  }
],
  labs:[
  {
    "id": "lab-actual-dependency-seams",
    "topicId": "current-dependency-graph-and-candidate-seams",
    "marker": "In the architecture dependency explorer, compare",
    "label": "Actual in-process dependencies versus proposed remote seams",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-real-local-commit-timeline",
    "topicId": "commit-timeline-for-actual-intake-and-hypothetical-extraction",
    "marker": "The in-process sequence diagram marks",
    "label": "Local intake commit boundary and hypothetical remote sequence",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-remote-duplicate-hypothesis",
    "topicId": "a-duplicated-decision-after-a-lost-response",
    "marker": "The duplicate command explorer intentionally",
    "label": "Duplicate merchant command and lost-response investigation",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-architecture-prediction",
    "topicId": "choose-a-boundary-before-seeing-the-trade-off",
    "marker": "In the prediction lab, commit",
    "label": "Predict the architecture boundary before revealing evidence",
    "legacyAfterBlock": 1
  }
]
 },
 '1.1.11': {
  id:'1.1.11',chapter:'C3',manuscript:manuscript11,
  componentPath:'./lesson1111/Lesson1111.tsx',
  topics:[
  {
    "id": "a-perfectly-valid-request-can-demand-an-illegal-business-effect",
    "heading": "Orient — A perfectly valid request can demand an illegal business effect",
    "nav": "A perfectly valid request can demand an illegal business effect",
    "legacySection": 1
  },
  {
    "id": "exact-learning-outcomes-and-prerequisites",
    "heading": "Orient — Exact learning outcomes and prerequisites",
    "nav": "Exact learning outcomes and prerequisites",
    "legacySection": 2
  },
  {
    "id": "first-define-what-it-means-for-a-fact-to-be-true",
    "heading": "Understand — First define what it means for a fact to be true",
    "nav": "First define what it means for a fact to be true",
    "legacySection": 3
  },
  {
    "id": "express-an-invariant-as-a-predicate-not-a-slogan",
    "heading": "Understand — Express an invariant as a predicate, not a slogan",
    "nav": "Express an invariant as a predicate, not a slogan",
    "legacySection": 4
  },
  {
    "id": "field-validation-is-not-a-business-state-decision",
    "heading": "Understand — Field validation is not a business-state decision",
    "nav": "Field validation is not a business-state decision",
    "legacySection": 5
  },
  {
    "id": "a-three-column-rule-to-evidence-classification",
    "heading": "Understand — A three-column rule-to-evidence classification",
    "nav": "A three-column rule-to-evidence classification",
    "legacySection": 6
  },
  {
    "id": "the-actual-request-boundary-in-the-java-platform",
    "heading": "Understand — The actual request boundary in the Java platform",
    "nav": "The actual request boundary in the Java platform",
    "legacySection": 7
  },
  {
    "id": "whole-snapshot-quotation-consistency",
    "heading": "Understand — Whole-snapshot quotation consistency",
    "nav": "Whole-snapshot quotation consistency",
    "legacySection": 8
  },
  {
    "id": "input-amount-computed-amount-and-source-authoritative-money",
    "heading": "Understand — Input amount, computed amount and source-authoritative money",
    "nav": "Input amount, computed amount and source-authoritative money",
    "legacySection": 9
  },
  {
    "id": "an-invariant-can-describe-a-state-or-a-transition",
    "heading": "Understand — An invariant can describe a state or a transition",
    "nav": "An invariant can describe a state or a transition",
    "legacySection": 10
  },
  {
    "id": "a-well-formed-command-after-cancellation-is-still-illegal",
    "heading": "Understand — A well-formed command after cancellation is still illegal",
    "nav": "A well-formed command after cancellation is still illegal",
    "legacySection": 11
  },
  {
    "id": "a-repeated-cancellation-and-the-difference-between-duplicate-command-and-duplica",
    "heading": "Understand — A repeated cancellation and the difference between duplicate command and duplicate effect",
    "nav": "A repeated cancellation and the difference between duplicate command and duplicate effect",
    "legacySection": 12
  },
  {
    "id": "the-unknown-payment-result-is-not-a-violated-invariant-you-can-erase",
    "heading": "Understand — The unknown payment result is not a violated invariant you can erase",
    "nav": "The unknown payment result is not a violated invariant you can erase",
    "legacySection": 13
  },
  {
    "id": "state-invariants-across-independent-owners-need-a-scope-boundary",
    "heading": "Understand — State invariants across independent owners need a scope boundary",
    "nav": "State invariants across independent owners need a scope boundary",
    "legacySection": 14
  },
  {
    "id": "rejection-semantics-are-part-of-correctness",
    "heading": "Understand — Rejection semantics are part of correctness",
    "nav": "Rejection semantics are part of correctness",
    "legacySection": 15
  },
  {
    "id": "the-check-must-be-placed-at-the-meaningful-write-boundary",
    "heading": "Understand — The check must be placed at the meaningful write boundary",
    "nav": "The check must be placed at the meaningful write boundary",
    "legacySection": 16
  },
  {
    "id": "domain-construction-application-policy-and-repository-ownership-differ",
    "heading": "Understand — Domain construction, application policy and repository ownership differ",
    "nav": "Domain construction, application policy and repository ownership differ",
    "legacySection": 17
  },
  {
    "id": "an-atomic-map-operation-protects-one-key-not-one-business-intent",
    "heading": "Understand — An atomic map operation protects one key, not one business intent",
    "nav": "An atomic map operation protects one key, not one business intent",
    "legacySection": 18
  },
  {
    "id": "the-check-then-act-race-defeats-a-correct-predicate",
    "heading": "Understand — The check-then-act race defeats a correct predicate",
    "nav": "The check-then-act race defeats a correct predicate",
    "legacySection": 19
  },
  {
    "id": "atomicity-isolation-and-consistency-are-not-synonyms",
    "heading": "Understand — Atomicity, isolation and consistency are not synonyms",
    "nav": "Atomicity, isolation and consistency are not synonyms",
    "legacySection": 20
  },
  {
    "id": "a-database-check-constraint-protects-a-particular-row-predicate",
    "heading": "Understand — A database CHECK constraint protects a particular row predicate",
    "nav": "A database CHECK constraint protects a particular row predicate",
    "legacySection": 21
  },
  {
    "id": "unique-protects-an-exact-key-not-a-vague-promise-of-idempotency",
    "heading": "Understand — UNIQUE protects an exact key, not a vague promise of idempotency",
    "nav": "UNIQUE protects an exact key, not a vague promise of idempotency",
    "legacySection": 22
  },
  {
    "id": "foreign-key-and-referential-integrity-have-a-boundary-too",
    "heading": "Understand — FOREIGN KEY and referential integrity have a boundary too",
    "nav": "FOREIGN KEY and referential integrity have a boundary too",
    "legacySection": 23
  },
  {
    "id": "row-versions-and-conditional-updates-turn-a-guard-into-a-commit-condition",
    "heading": "Understand — Row versions and conditional updates turn a guard into a commit condition",
    "nav": "Row versions and conditional updates turn a guard into a commit condition",
    "legacySection": 24
  },
  {
    "id": "transaction-isolation-and-write-skew-complicate-multi-row-invariants",
    "heading": "Understand — Transaction isolation and write skew complicate multi-row invariants",
    "nav": "Transaction isolation and write skew complicate multi-row invariants",
    "legacySection": 25
  },
  {
    "id": "a-hypothetical-database-schema-is-a-specification-not-evidence",
    "heading": "Understand — A hypothetical database schema is a specification, not evidence",
    "nav": "A hypothetical database schema is a specification, not evidence",
    "legacySection": 26
  },
  {
    "id": "a-database-cannot-certify-another-organization-s-business-fact",
    "heading": "Understand — A database cannot certify another organization's business fact",
    "nav": "A database cannot certify another organization's business fact",
    "legacySection": 27
  },
  {
    "id": "classify-failure-by-the-first-missing-guarantee",
    "heading": "Understand — Classify failure by the first missing guarantee",
    "nav": "Classify failure by the first missing guarantee",
    "legacySection": 28
  },
  {
    "id": "work-through-a-precise-counterexample-casebook",
    "heading": "Explore — Work through a precise counterexample casebook",
    "nav": "Work through a precise counterexample casebook",
    "legacySection": 29
  },
  {
    "id": "build-the-invariant-then-discover-its-bypass",
    "heading": "Explore — Build the invariant, then discover its bypass",
    "nav": "Build the invariant, then discover its bypass",
    "legacySection": 30
  },
  {
    "id": "compare-the-three-enforcement-layers-and-their-evidence",
    "heading": "Explore — Compare the three enforcement layers and their evidence",
    "nav": "Compare the three enforcement layers and their evidence",
    "legacySection": 31
  },
  {
    "id": "make-the-lost-update-race-visible",
    "heading": "Explore — Make the lost-update race visible",
    "nav": "Make the lost-update race visible",
    "legacySection": 32
  },
  {
    "id": "commit-to-the-most-defensible-invariant-claim",
    "heading": "Predict — Commit to the most defensible invariant claim",
    "nav": "Commit to the most defensible invariant claim",
    "legacySection": 33
  },
  {
    "id": "the-exact-new-java-domain-invariant-and-application-hook",
    "heading": "Engineer — The exact new Java domain invariant and application hook",
    "nav": "The exact new Java domain invariant and application hook",
    "legacySection": 34
  },
  {
    "id": "the-local-cross-lifecycle-invariant-and-its-write-point",
    "heading": "Engineer — The local cross-lifecycle invariant and its write point",
    "nav": "The local cross-lifecycle invariant and its write point",
    "legacySection": 35
  },
  {
    "id": "build-a-counterexample-matrix-before-trusting-green-tests",
    "heading": "Verify — Build a counterexample matrix before trusting green tests",
    "nav": "Build a counterexample matrix before trusting green tests",
    "legacySection": 36
  },
  {
    "id": "what-the-actual-failure-evidence-establishes",
    "heading": "Verify — What the actual failure evidence establishes",
    "nav": "What the actual failure evidence establishes",
    "legacySection": 37
  },
  {
    "id": "investigate-the-double-charge-report-without-guessing",
    "heading": "Diagnose — Investigate the double-charge report without guessing",
    "nav": "Investigate the double-charge report without guessing",
    "legacySection": 38
  },
  {
    "id": "why-notnull-alone-cannot-protect-payment-correctness",
    "heading": "Defend — Why @NotNull alone cannot protect payment correctness",
    "nav": "Why @NotNull alone cannot protect payment correctness",
    "legacySection": 39
  },
  {
    "id": "make-invariant-claims-falsifiable-for-reviewers",
    "heading": "Defend — Make invariant claims falsifiable for reviewers",
    "nav": "Make invariant claims falsifiable for reviewers",
    "legacySection": 40
  },
  {
    "id": "transfer-invariant-reasoning-to-banking-reservations-and-inventory",
    "heading": "Retain — Transfer invariant reasoning to banking, reservations and inventory",
    "nav": "Transfer invariant reasoning to banking, reservations and inventory",
    "legacySection": 41
  },
  {
    "id": "active-recall-and-staff-level-mastery-gate",
    "heading": "Retain — Active recall and Staff-level mastery gate",
    "nav": "Active recall and Staff-level mastery gate",
    "legacySection": 42
  }
],
  labs:[
  {
    "id": "lab-invariant-builder",
    "topicId": "build-the-invariant-then-discover-its-bypass",
    "marker": "In the invariant builder, vary",
    "label": "Construct quote and cancellation counterexamples with real enforcement limits",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-three-enforcement-layers",
    "topicId": "compare-the-three-enforcement-layers-and-their-evidence",
    "marker": "The three-column rule-to-evidence lab shows",
    "label": "Validation, domain and hypothetical database rule-to-evidence matrix",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-check-then-act-race",
    "topicId": "make-the-lost-update-race-visible",
    "marker": "The race explorer reveals",
    "label": "Check-then-act concurrency compared with one-JVM atomic update",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-invariant-prediction",
    "topicId": "commit-to-the-most-defensible-invariant-claim",
    "marker": "The prediction-before-reveal lab provides",
    "label": "Predict invariant scope and diagnose overbroad guarantees",
    "legacyAfterBlock": 1
  }
]
 },
 '1.1.12': {
  id:'1.1.12',chapter:'C3',manuscript:manuscript12,
  componentPath:'./lesson1112/Lesson1112.tsx',
  topics:[
  {
    "id": "two-identical-looking-receipts-do-not-prove-two-charges",
    "heading": "Orient — Two identical-looking receipts do not prove two charges",
    "nav": "Two identical-looking receipts do not prove two charges",
    "legacySection": 1
  },
  {
    "id": "scope-contract-and-prerequisites-from-the-authoritative-blueprint",
    "heading": "Orient — Scope contract and prerequisites from the authoritative blueprint",
    "nav": "Scope contract and prerequisites from the authoritative blueprint",
    "legacySection": 2
  },
  {
    "id": "five-identities-that-engineers-incorrectly-collapse",
    "heading": "Understand — Five identities that engineers incorrectly collapse",
    "nav": "Five identities that engineers incorrectly collapse",
    "legacySection": 3
  },
  {
    "id": "a-duplicate-request-command-state-change-event-and-external-effect-are-different",
    "heading": "Understand — A duplicate request, command, state change, event and external effect are different",
    "nav": "A duplicate request, command, state change, event and external effect are different",
    "legacySection": 4
  },
  {
    "id": "idempotency-is-a-semantic-property-of-an-operation",
    "heading": "Understand — Idempotency is a semantic property of an operation",
    "nav": "Idempotency is a semantic property of an operation",
    "legacySection": 5
  },
  {
    "id": "at-most-once-at-least-once-and-exactly-once-are-not-interchangeable",
    "heading": "Understand — At-most-once, at-least-once and exactly-once are not interchangeable",
    "nav": "At-most-once, at-least-once and exactly-once are not interchangeable",
    "legacySection": 6
  },
  {
    "id": "response-loss-creates-uncertainty-not-proof-of-failure",
    "heading": "Understand — Response loss creates uncertainty, not proof of failure",
    "nav": "Response loss creates uncertainty, not proof of failure",
    "legacySection": 7
  },
  {
    "id": "a-deduplication-key-needs-a-credible-scope",
    "heading": "Understand — A deduplication key needs a credible scope",
    "nav": "A deduplication key needs a credible scope",
    "legacySection": 8
  },
  {
    "id": "same-key-with-different-payload-must-not-silently-substitute-intent",
    "heading": "Understand — Same key with different payload must not silently substitute intent",
    "nav": "Same key with different payload must not silently substitute intent",
    "legacySection": 9
  },
  {
    "id": "payload-equality-does-not-prove-two-requests-have-the-same-business-intent",
    "heading": "Understand — Payload equality does not prove two requests have the same business intent",
    "nav": "Payload equality does not prove two requests have the same business intent",
    "legacySection": 10
  },
  {
    "id": "key-retention-and-expiration-are-domain-decisions-not-cache-trivia",
    "heading": "Understand — Key retention and expiration are domain decisions, not cache trivia",
    "nav": "Key retention and expiration are domain decisions, not cache trivia",
    "legacySection": 11
  },
  {
    "id": "first-replayed-conflicted-and-response-lost-are-distinct-outcomes",
    "heading": "Understand — First, replayed, conflicted and response-lost are distinct outcomes",
    "nav": "First, replayed, conflicted and response-lost are distinct outcomes",
    "legacySection": 12
  },
  {
    "id": "a-rejection-can-be-replayed-without-being-treated-as-a-success",
    "heading": "Understand — A rejection can be replayed without being treated as a success",
    "nav": "A rejection can be replayed without being treated as a success",
    "legacySection": 13
  },
  {
    "id": "the-real-place-order-path-intentionally-remains-non-idempotent",
    "heading": "Understand — The real Place Order path intentionally remains non-idempotent",
    "nav": "The real Place Order path intentionally remains non-idempotent",
    "legacySection": 14
  },
  {
    "id": "merchant-accept-same-key-new-key-and-source-authority",
    "heading": "Understand — Merchant Accept: same key, new key and source authority",
    "nav": "Merchant Accept: same key, new key and source authority",
    "legacySection": 15
  },
  {
    "id": "payment-submit-and-an-additional-paymentattempt-are-distinct-from-double-capture",
    "heading": "Understand — Payment Submit and an additional PaymentAttempt are distinct from double capture",
    "nav": "Payment Submit and an additional PaymentAttempt are distinct from double capture",
    "legacySection": 16
  },
  {
    "id": "provider-callback-repetitions-and-a-later-independent-observation",
    "heading": "Understand — Provider callback repetitions and a later independent observation",
    "nav": "Provider callback repetitions and a later independent observation",
    "legacySection": 17
  },
  {
    "id": "cancellation-request-replay-versus-a-second-cancellation-request",
    "heading": "Understand — Cancellation request replay versus a second cancellation request",
    "nav": "Cancellation request replay versus a second cancellation request",
    "legacySection": 18
  },
  {
    "id": "refund-initiation-is-not-settlement-and-replay-does-not-erase-liability",
    "heading": "Understand — Refund initiation is not settlement and replay does not erase liability",
    "nav": "Refund initiation is not settlement and replay does not erase liability",
    "legacySection": 19
  },
  {
    "id": "the-command-result-ledger-is-not-the-business-transaction-log",
    "heading": "Understand — The command-result ledger is not the business transaction log",
    "nav": "The command-result ledger is not the business transaction log",
    "legacySection": 20
  },
  {
    "id": "why-the-map-uses-one-atomic-compute-rather-than-check-then-insert",
    "heading": "Understand — Why the map uses one atomic compute rather than check then insert",
    "nav": "Why the map uses one atomic compute rather than check then insert",
    "legacySection": 21
  },
  {
    "id": "a-replayed-response-and-a-current-state-response-are-not-equivalent",
    "heading": "Understand — A replayed response and a current-state response are not equivalent",
    "nav": "A replayed response and a current-state response are not equivalent",
    "legacySection": 22
  },
  {
    "id": "two-distinct-command-ids-can-still-represent-one-accidental-retry",
    "heading": "Understand — Two distinct command IDs can still represent one accidental retry",
    "nav": "Two distinct command IDs can still represent one accidental retry",
    "legacySection": 23
  },
  {
    "id": "two-keys-can-race-for-the-same-business-resource-without-being-duplicates",
    "heading": "Understand — Two keys can race for the same business resource without being duplicates",
    "nav": "Two keys can race for the same business resource without being duplicates",
    "legacySection": 24
  },
  {
    "id": "losing-a-receipt-map-is-different-from-rolling-back-an-effect",
    "heading": "Understand — Losing a receipt map is different from rolling back an effect",
    "nav": "Losing a receipt map is different from rolling back an effect",
    "legacySection": 25
  },
  {
    "id": "a-new-local-key-may-be-rejected-even-when-the-old-result-was-successful",
    "heading": "Understand — A new local key may be rejected even when the old result was successful",
    "nav": "A new local key may be rejected even when the old result was successful",
    "legacySection": 26
  },
  {
    "id": "a-lost-reply-can-hide-a-locally-rejected-decision-too",
    "heading": "Understand — A lost reply can hide a locally rejected decision too",
    "nav": "A lost reply can hide a locally rejected decision too",
    "legacySection": 27
  },
  {
    "id": "security-a-replay-cache-can-expose-another-user-s-answer",
    "heading": "Understand — Security: a replay cache can expose another user's answer",
    "nav": "Security: a replay cache can expose another user's answer",
    "legacySection": 28
  },
  {
    "id": "canonical-payloads-are-harder-than-string-comparison",
    "heading": "Understand — Canonical payloads are harder than string comparison",
    "nav": "Canonical payloads are harder than string comparison",
    "legacySection": 29
  },
  {
    "id": "the-missing-in-progress-and-unknown-outcome-states",
    "heading": "Understand — The missing IN_PROGRESS and UNKNOWN outcome states",
    "nav": "The missing IN_PROGRESS and UNKNOWN outcome states",
    "legacySection": 30
  },
  {
    "id": "why-storing-the-replay-response-with-a-business-effect-matters",
    "heading": "Understand — Why storing the replay response with a business effect matters",
    "nav": "Why storing the replay response with a business effect matters",
    "legacySection": 31
  },
  {
    "id": "transport-retry-policies-can-amplify-duplicate-effects",
    "heading": "Understand — Transport retry policies can amplify duplicate effects",
    "nav": "Transport retry policies can amplify duplicate effects",
    "legacySection": 32
  },
  {
    "id": "two-receipts-work-backwards-from-authoritative-identities",
    "heading": "Diagnose — Two receipts: work backwards from authoritative identities",
    "nav": "Two receipts: work backwards from authoritative identities",
    "legacySection": 33
  },
  {
    "id": "why-duplicated-notifications-may-conceal-a-single-authoritative-effect",
    "heading": "Diagnose — Why duplicated notifications may conceal a single authoritative effect",
    "nav": "Why duplicated notifications may conceal a single authoritative effect",
    "legacySection": 34
  },
  {
    "id": "read-the-exact-new-localcommandreplayservice-control-flow",
    "heading": "Engineer — Read the exact new LocalCommandReplayService control flow",
    "nav": "Read the exact new LocalCommandReplayService control flow",
    "legacySection": 35
  },
  {
    "id": "read-the-13-new-spring-junit-counterexamples-by-guarantee",
    "heading": "Engineer — Read the 13 new Spring JUnit counterexamples by guarantee",
    "nav": "Read the 13 new Spring JUnit counterexamples by guarantee",
    "legacySection": 36
  },
  {
    "id": "do-not-confuse-local-replay-with-a-safe-real-payment-integration",
    "heading": "Engineer — Do not confuse local replay with a safe real payment integration",
    "nav": "Do not confuse local replay with a safe real payment integration",
    "legacySection": 37
  },
  {
    "id": "make-repeated-commands-and-effect-counts-visible",
    "heading": "Explore — Make repeated commands and effect counts visible",
    "nav": "Make repeated commands and effect counts visible",
    "legacySection": 38
  },
  {
    "id": "reconstruct-a-retry-across-the-lost-response-window",
    "heading": "Explore — Reconstruct a retry across the lost-response window",
    "nav": "Reconstruct a retry across the lost-response window",
    "legacySection": 39
  },
  {
    "id": "compare-semantics-for-place-accept-pay-cancel-and-refund",
    "heading": "Explore — Compare semantics for place, accept, pay, cancel and refund",
    "nav": "Compare semantics for place, accept, pay, cancel and refund",
    "legacySection": 40
  },
  {
    "id": "separate-the-four-kinds-of-duplication-before-revealing-an-answer",
    "heading": "Predict — Separate the four kinds of duplication before revealing an answer",
    "nav": "Separate the four kinds of duplication before revealing an answer",
    "legacySection": 41
  },
  {
    "id": "the-evidence-hierarchy-from-model-to-actual-runtime",
    "heading": "Verify — The evidence hierarchy, from model to actual runtime",
    "nav": "The evidence hierarchy, from model to actual runtime",
    "legacySection": 42
  },
  {
    "id": "a-failure-matrix-makes-every-unsupported-guarantee-explicit",
    "heading": "Verify — A failure matrix makes every unsupported guarantee explicit",
    "nav": "A failure matrix makes every unsupported guarantee explicit",
    "legacySection": 43
  },
  {
    "id": "staff-level-defense-of-the-local-replay-design",
    "heading": "Diagnose — Staff-level defense of the local replay design",
    "nav": "Staff-level defense of the local replay design",
    "legacySection": 44
  },
  {
    "id": "idempotency-does-not-replace-state-guards-or-source-verification",
    "heading": "Defend — Idempotency does not replace state guards or source verification",
    "nav": "Idempotency does not replace state guards or source verification",
    "legacySection": 45
  },
  {
    "id": "transfer-the-identity-model-to-banking-booking-and-inventory",
    "heading": "Retain — Transfer the identity model to banking, booking and inventory",
    "nav": "Transfer the identity model to banking, booking and inventory",
    "legacySection": 46
  },
  {
    "id": "active-recall-counterexample-generation-and-mastery-gate",
    "heading": "Retain — Active recall, counterexample generation and mastery gate",
    "nav": "Active recall, counterexample generation and mastery gate",
    "legacySection": 47
  }
],
  labs:[
  {
    "id": "lab-scoped-command-ledger",
    "topicId": "make-repeated-commands-and-effect-counts-visible",
    "marker": "In the duplicate-command ledger lab, choose",
    "label": "Scoped command reception ledger and local effect counters",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-reply-loss-timeline",
    "topicId": "reconstruct-a-retry-across-the-lost-response-window",
    "marker": "The retry timeline laboratory models",
    "label": "Lost-response retry chronology with distinct request and command IDs",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-five-command-families",
    "topicId": "compare-semantics-for-place-accept-pay-cancel-and-refund",
    "marker": "The command-family semantics explorer lets",
    "label": "Five command families and source-owned repeat semantics",
    "legacyAfterBlock": 1
  },
  {
    "id": "lab-duplicate-prediction",
    "topicId": "separate-the-four-kinds-of-duplication-before-revealing-an-answer",
    "marker": "The prediction-before-reveal practice asks",
    "label": "Prediction-first duplicate effect and identity challenge",
    "legacyAfterBlock": 1
  }
]
 },
} satisfies Record<string,AuthoredEntry>;
export type AuthoredLessonId = keyof typeof authoredLessonRegistry;
export const authoredLessonIds = Object.keys(authoredLessonRegistry) as AuthoredLessonId[];
export function getAuthoredLesson(id:string):AuthoredEntry|undefined{
 return Object.prototype.hasOwnProperty.call(authoredLessonRegistry,id)
   ?authoredLessonRegistry[id as AuthoredLessonId] : undefined;
}
export function getLessonTopics(id:string){
 const lesson=getAuthoredLesson(id);
 if(!lesson)return [];
 const sections=parseCanonicalSections(lesson.manuscript);
 return sections.map((section,index)=>({
   ...section,...lesson.topics[index],
   // Validate one-to-one mapping in CI; no silent fallback of editorial metadata.
 }));
}
export function topicForQuery(id:string,params:URLSearchParams){
 const entry=getAuthoredLesson(id);
 if(!entry)return undefined;
 const stable=params.get('topic');
 if(stable)return entry.topics.find(t=>t.id===stable);
 const numeric=params.get('section');
 if(numeric!==null&&/^\d+$/.test(numeric))
   return entry.topics.find(t=>t.legacySection===Number(numeric));
 return entry.topics[0];
}
export function getLabAnchor(id:string,topicId:string,label:string):LabAnchor|undefined{
 return getAuthoredLesson(id)?.labs.find(l=>l.topicId===topicId&&l.label===label);
}
export function sectionMenuTitle(lessonId:string,index:number,fallback:string):string{
 return getAuthoredLesson(lessonId)?.topics[index]?.nav??fallback;
}
