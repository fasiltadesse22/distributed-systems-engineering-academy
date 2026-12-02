/**
 * Lesson 1.1.11 classroom-only explanation layer.
 * Java source-backed mechanisms are marked precisely. No JVM/SQL/provider is
 * executed by these TypeScript functions.
 */
export type Layer='http'|'application'|'direct-map'|'sql-hypothesis';
export type Rule='quote'|'cancel-payment'|'same-order-id'|'double-capture'|'refunded';
export type Evidence='JAVA_LOCAL_INTAKE'|'JAVA_LOCAL_CLASSROOM'|'HYPOTHETICAL_SQL'|'NOT_IMPLEMENTED'|'PURE_COUNTEREXAMPLE';
export interface Outcome {verdict:string;predicate:string;mechanism:string;proof:Evidence;limits:string;detail:string}
export interface QuoteInput {quantity:number;unitCents:number;lineCents:number;quoteCents:number;itemCode:string;layer:Layer}
export const startingQuote:QuoteInput={quantity:2,unitCents:1250,lineCents:2500,quoteCents:2500,itemCode:'lentil-bowl',layer:'application'};
function safeInteger(n:number){return Number.isSafeInteger(n)}
export function inspectQuote(x:QuoteInput):Outcome {
 const range=safeInteger(x.quantity)&&x.quantity>=1&&x.quantity<=20;
 const price=safeInteger(x.unitCents)&&x.unitCents>=0;
 const line=safeInteger(x.lineCents),total=safeInteger(x.quoteCents);
 const product=x.quantity*x.unitCents;
 const arithmetic=safeInteger(product);
 const match=range&&price&&line&&total&&arithmetic&&product===x.lineCents&&x.quoteCents===x.lineCents;
 const reasons=[
  !range?'INVALID_QUANTITY':'',
  !price?'NEGATIVE_OR_INVALID_UNIT_PRICE':'',
  !arithmetic?'ARITHMETIC_OVERFLOW_OR_UNSAFE_JS_INTEGER':'',
  arithmetic&&product!==x.lineCents?'LINE_TOTAL_MISMATCH':'',
  x.quoteCents!==x.lineCents?'QUOTED_TOTAL_MISMATCH':'',
  !x.itemCode.trim()?'BLANK_ITEM_CODE':''
 ].filter(Boolean);
 const valid=match&&Boolean(x.itemCode.trim());
 if(x.layer==='http')return {
  verdict:range&&Boolean(x.itemCode.trim())?'SHAPE PASSES; FULL QUOTE NOT CHECKED':'SHAPE REJECTED',
  predicate:'Body fields and quantity bounds only',mechanism:'Jakarta @NotBlank, @Min, @Max and service request checks',
  proof:'JAVA_LOCAL_INTAKE',limits:'The public PlaceOrderRequest has no client price field. These controls are an assembled internal quote, not an API to submit a client price.',
  detail:valid?'Shape passes; does not establish merchant price or payment.':'Even valid numeric fields cannot prove the line sum or source authority.'
 };
 if(x.layer==='direct-map')return {
  verdict:'DIRECT MAP SAVE DOES NOT VALIDATE QUOTE',
  predicate:'Same OrderId may be created once in one JVM, regardless of quote consistency',
  mechanism:'InMemoryOrderRepository.putIfAbsent',proof:'JAVA_LOCAL_INTAKE',
  limits:'New negative JUnit test successfully saves a malformed Order directly: application guard is bypassed. No SQL engine.',
  detail:valid?'This candidate happens to be consistent; the map did not check that fact.':'This invalid candidate would still be accepted by the low-level map if the key is new.'
 };
 if(x.layer==='sql-hypothesis')return {
  verdict:'DATABASE CONSTRAINT NOT IMPLEMENTED',
  predicate:'Proposed CHECK/UNIQUE/FK would require real schema, owner and transaction; cross-line sum is not automatically a row CHECK',
  mechanism:'Future Cluster 1.2 PostgreSQL only (no DDL or database run)',proof:'NOT_IMPLEMENTED',
  limits:'No SQL table, server, migration, concurrent database clients or committed database evidence exists.',
  detail:valid?'A successful Java predicate is not an SQL constraint.':'An invalid line sum would need an enforceable transactional design, not a fictitious CHECK.'
 };
 return {
  verdict:valid?'RECORDABLE QUOTE INVARIANT PASSES':'RECORDABLE QUOTE INVARIANT REJECTS',
  predicate:'1 <= quantity <= 20, nonnegative cents, exact product and checked aggregate equality',
  mechanism:'OrderIntakeInvariants.requireRecordable before PlaceOrderService.repository.save',
  proof:'JAVA_LOCAL_INTAKE',
  limits:'Only deliberate UC-001 application write path; a direct repository writer bypasses it. No real merchant quotation or bank evidence.',
  detail:valid?'2 × 1250 = 2500 in the default case; consistent snapshot, but still only a synthetic server-owned quote.':reasons.join(' · ')
 };
}
export function cancellationInvariant(journey:'ACTIVE'|'CANCELLATION_REQUESTED',action:'SUBMIT_PAYMENT'|'REQUEST_CANCELLATION'):Outcome {
 if(action==='SUBMIT_PAYMENT'&&journey==='CANCELLATION_REQUESTED')return {
  verdict:'REJECTED · CANCEL_RACE',predicate:'No NEW simulated payment submission while cancellation request is pending',
  mechanism:'LocalCompositionSimulation.decide command-time state guard, same-key JVM compute',
  proof:'JAVA_LOCAL_CLASSROOM',detail:'Identical prior Snapshot reference, unchanged history, no simulated payment success fact.',
  limits:'Classroom TeachingPolicy only; there is no real payment provider or approved cancellation policy.'
 };
 if(action==='REQUEST_CANCELLATION'&&journey==='CANCELLATION_REQUESTED')return {
  verdict:'REJECTED · CANCELLATION_STATE',predicate:'No second applied local request transition when already pending',
  mechanism:'LocalCompositionSimulation decision guard',
  proof:'JAVA_LOCAL_CLASSROOM',detail:'No second local request fact; not a general command-ID replay protocol.',
  limits:'POL-03 remains unresolved; this is not production cancellation authority.'
 };
 return {
  verdict:'ELIGIBLE UNDER EXPLICIT CLASSROOM POLICY',predicate:'Current teaching journey ACTIVE and actor assumed eligible',
  mechanism:'LocalCompositionSimulation state transition, no external I/O',
  proof:'JAVA_LOCAL_CLASSROOM',detail:'A local action can be applied, with a Simulated observation only.',
  limits:'Not merchant/cancellation/payment approval, no bank/kitchen contact or persistent log.'
 };
}
export interface MatrixCase {id:Rule;name:string;http:string;application:string;database:string;source:string;counterexample:string}
export const matrix:MatrixCase[]=[
 {id:'quote',name:'Whole order quotation equals checked line sum',
 http:'Field shape only; the API has no client price.',application:'VERIFIED: OrderIntakeInvariants on UC-001 application write path; direct map bypass remains.',
 database:'NOT IMPLEMENTED: cross-line sum needs actual owned schema and transaction.',source:'Server-owned synthetic menu; not live merchant offer.',
 counterexample:'2 × 1250 = 2500 but quoted 2400, fields remain well-typed.'},
 {id:'cancel-payment',name:'No new payment after cancellation request',
 http:'No public payment endpoint exists; @NotNull cannot inspect teaching journey.',
 application:'VERIFIED CLASSROOM: well-formed SUBMIT_PAYMENT rejected CANCEL_RACE.',
 database:'NOT IMPLEMENTED: would require durable lifecycle/conditional update.',
 source:'Cancellation and payment policy unapproved, no external effects.',
 counterexample:'Journey CANCELLATION_REQUESTED, valid local SUBMIT_PAYMENT.'},
 {id:'same-order-id',name:'One create per identical OrderId inside JVM',
 http:'Request UUID is customerId; OrderId allocated by service.',
 application:'VERIFIED LOCAL: repository putIfAbsent refuses replacing same OrderId.',
 database:'NOT IMPLEMENTED: future primary key would protect the same technical key.',
 source:'Platform process-local intake ID only, not customer intent key.',
 counterexample:'Two identical POST requests generate two distinct OrderIds.'},
 {id:'double-capture',name:'No double provider capture for one logical intent',
 http:'No provider capture endpoint exists.',
 application:'NOT IMPLEMENTED: simulator models state, not money or approved operation ID.',
 database:'NOT IMPLEMENTED: unique payment attempt ID alone would not prevent two provider effects.',
 source:'Real provider/bank not integrated; POL-08 unresolved.',
 counterexample:'Two distinct capture operations could be sent after a lost reply in a hypothetical system.'},
 {id:'refunded',name:'Refund requires a recognized cause and provider proof',
 http:'No public refund API exists.',
 application:'VERIFIED CLASSROOM: local refund state requires simulated rejection/cancellation; SUBMITTED_UNKNOWN cannot be treated as captured.',
 database:'NOT IMPLEMENTED: a status CHECK cannot certify bank settlement.',
 source:'No bank refund authority or commercial liability policy; POL-05–POL-07 unresolved.',
 counterexample:'Merchant rejected + capture UNKNOWN; refund attempt must not claim completion.'}
];
export function ruleMatrix(id:Rule):MatrixCase {return matrix.find(c=>c.id===id)!;}
export type RaceMode='unprotected'|'local-atomic'|'sql-proposal';
export type RaceDecision='ACCEPT'|'REJECT';
export interface RaceStep {at:number;actor:string;action:string;observed:string}
export interface RaceResult {label:string;outcomes:string;trace:RaceStep[];mechanism:string;classification:Evidence;remaining:string}
export function race(mode:RaceMode,first:RaceDecision,second:RaceDecision):RaceResult {
 if(mode==='unprotected')return {
  label:'BOTH GUARDS PASS · CHECK-THEN-ACT RACE',
  outcomes:'Two independent decisions can be emitted; last unconditional write wins: '+second,
  trace:[
   {at:1,actor:'Writer A',action:'Read PENDING',observed:'PENDING'},
   {at:2,actor:'Writer B',action:'Read PENDING',observed:'PENDING'},
   {at:3,actor:'Writer A',action:'Pure guard passes',observed:'still PENDING'},
   {at:4,actor:'Writer B',action:'Pure guard passes',observed:'still PENDING'},
   {at:5,actor:'Writer A',action:'Unconditional write '+first,observed:first},
   {at:6,actor:'Writer B',action:'Unconditional write '+second,observed:second}
  ],
  mechanism:'COUNTERFACTUAL shared state lacking atomic commit enforcement',
  classification:'PURE_COUNTEREXAMPLE',
  remaining:'Not current JVM session behavior; shows what a correct guard alone cannot prevent.'
 };
 }
 const proposal=mode==='sql-proposal';
 return {
  label:proposal?'HYPOTHETICAL SQL CONDITIONAL COMMIT':'ONE-JVM SAME-KEY ATOMIC UPDATE',
  outcomes:'Only first terminal candidate '+first+' applied; later '+second+' rejected, no second success fact',
  trace:[
   {at:1,actor:'Writer A',action:'Enter guarded commit for one key',observed:'PENDING'},
   {at:2,actor:'Writer A',action:'Guard and set '+first,observed:first},
   {at:3,actor:'Writer B',action:'Attempt same key after first commit',observed:first},
   {at:4,actor:'Writer B',action:'Reject: no longer PENDING',observed:first}
  ],
  mechanism:proposal?'Future UPDATE ... WHERE state=PENDING/version expected, real DB not present':'ConcurrentHashMap.compute serializes a single local classroom session key',
  classification:proposal?'HYPOTHETICAL_SQL':'JAVA_LOCAL_CLASSROOM',
  remaining:proposal?'Requires actual PostgreSQL, transaction, contention and crash tests.':'Not durable and not cross-JVM or merchant-authoritative.'
 };
}
export type Question={id:string;claim:string;choices:string[];correct:string;reason:string;basis:string};
export const predictions:Question[]=[
 {id:'notnull',claim:'A payment object passes @NotNull and @Min. What has been proven?',
 choices:['Field-level shape and range only','No double capture is possible','A bank confirmed settlement'],
 correct:'Field-level shape and range only',reason:'State, actor authority and provider evidence require separate mechanisms.',basis:'Bean Validation, not bank or transaction'},
 {id:'sum',claim:'Order lines total 2500 cents, stored quote is 2400 cents. What is missing?',
 choices:['Whole-snapshot quote invariant','A customer name validator','A Kubernetes deployment'],
 correct:'Whole-snapshot quote invariant',reason:'Each field can be individually well formed yet violate sum-of-lines equality.',basis:'OrderIntakeInvariants pure + app pre-save'},
 {id:'cancel',claim:'Journey CANCELLATION_REQUESTED; well-formed classroom SUBMIT_PAYMENT. Correct outcome?',
 choices:['Reject CANCEL_RACE and preserve snapshot','Capture money immediately','Mark the customer already refunded'],
 correct:'Reject CANCEL_RACE and preserve snapshot',reason:'A command can be shape-valid and temporally illegal in the local training model.',basis:'InvariantCounterexampleIntegrationTest, no bank'},
 {id:'unknown',claim:'Simulated payment response was lost; merchant rejected. What is safe?',
 choices:['Keep SUBMITTED_UNKNOWN until source evidence exists','Assume capture never happened','Confirm refund immediately'],
 correct:'Keep SUBMITTED_UNKNOWN until source evidence exists',reason:'Timeout does not distinguish not-delivered from effect-then-lost-response.',basis:'Local simulator only; external result unavailable'},
 {id:'db',claim:'Where is a PostgreSQL UNIQUE constraint currently active in the platform?',
 choices:['Nowhere; no database exists','In ConcurrentHashMap.putIfAbsent','Inside a Java @NotNull annotation'],
 correct:'Nowhere; no database exists',reason:'One-JVM atomic map behavior is not a database write constraint.',basis:'Repository source, future Cluster 1.2'},
 {id:'ids',claim:'Two identical POSTs allocate different OrderIds. Would UNIQUE(OrderId) deduplicate them?',
 choices:['No, different technical keys can both be unique','Yes, all identical HTTP bodies collapse automatically','Yes, a local race lock proves it'],
 correct:'No, different technical keys can both be unique',reason:'Logical customer intent requires approved operation identity and enforcement.',basis:'Existing retry-negative Java test, POL-08 unresolved'},
 {id:'guard',claim:'Two writers read PENDING and both pass the guard before writing. What is missing?',
 choices:['Commit-boundary atomic condition/serialization','More @NotBlank annotations','An extra DTO field unrelated to state'],
 correct:'Commit-boundary atomic condition/serialization',reason:'Both pure decisions can be locally correct while concurrent commits violate one-shot semantics.',basis:'Conceptual race; current local compute covers one JVM key'},
 {id:'bypass',claim:'An invalid Order is written directly to in-memory repository. What does this show?',
 choices:['The application-level check is bypassable','A SQL CHECK failed to fire','The production bank was charged'],
 correct:'The application-level check is bypassable',reason:'Recordability is asserted by PlaceOrderService, not every map writer.',basis:'OrderIntakeInvariantsTest explicit negative'}
];
