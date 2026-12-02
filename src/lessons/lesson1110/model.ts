/** Lesson 1.1.10: deterministic architecture COUNTERFACTUALS, never Java execution. */
export type Focus='intake'|'composition';
export type Candidate='none'|'merchant'|'payment';
export type Topology='current'|'modular'|'remote';
export type Force='none'|'owner'|'latency'|'isolation'|'security'|'coupling';
export type EdgeClass='OBSERVED_IN_PROCESS'|'OBSERVED_LOCAL_PORT'|'HYPOTHETICAL_REMOTE';
export type Evidence='JAVA_LOCAL_INTAKE'|'JAVA_LOCAL_SIMULATION'|'HYPOTHETICAL';
export interface Node {id:string;title:string;role:string;scope:Evidence}
export interface Edge {from:string;to:string;label:string;type:EdgeClass;effect:string}
const nodes:Node[]=[
 {id:'http',title:'HTTP OrderController',role:'Adapter, real POST/GET intake',scope:'JAVA_LOCAL_INTAKE'},
 {id:'service',title:'PlaceOrderService',role:'Application use case, validation/quote',scope:'JAVA_LOCAL_INTAKE'},
 {id:'menu',title:'MenuCatalog',role:'Application port / static fixture',scope:'JAVA_LOCAL_INTAKE'},
 {id:'repository',title:'OrderRepository',role:'Application port; create-only local write',scope:'JAVA_LOCAL_INTAKE'},
 {id:'domain',title:'Order + typed identities',role:'Pure immutable domain state',scope:'JAVA_LOCAL_INTAKE'},
 {id:'composer',title:'LocalCompositionSimulation',role:'Opt-in classroom session, not API',scope:'JAVA_LOCAL_SIMULATION'},
 {id:'merchant',title:'RestaurantDecisionLifecycle',role:'Pure hypothetical merchant decision',scope:'JAVA_LOCAL_SIMULATION'},
 {id:'payment',title:'SimulatedPaymentPort',role:'Deterministic local double, no bank',scope:'JAVA_LOCAL_SIMULATION'},
 {id:'future',title:'Possible independent owner',role:'Not implemented / no remote interface',scope:'HYPOTHETICAL'}
];
export const observedEdges:Edge[]=[
 {from:'http',to:'service',label:'PlaceOrderCommand',type:'OBSERVED_IN_PROCESS',effect:'No remote command; controller translates HTTP'},
 {from:'service',to:'menu',label:'findRestaurant()',type:'OBSERVED_LOCAL_PORT',effect:'Static menu read; not merchant acceptance'},
 {from:'service',to:'domain',label:'construct Order',type:'OBSERVED_IN_PROCESS',effect:'Pure immutable value creation'},
 {from:'service',to:'repository',label:'save(Order)',type:'OBSERVED_LOCAL_PORT',effect:'One volatile create-only map putIfAbsent'},
 {from:'composer',to:'repository',label:'findById()',type:'OBSERVED_LOCAL_PORT',effect:'Check real intake before local session'},
 {from:'composer',to:'merchant',label:'decide()',type:'OBSERVED_IN_PROCESS',effect:'Pure guarded illustrative candidate'},
 {from:'composer',to:'payment',label:'observe(preset)',type:'OBSERVED_LOCAL_PORT',effect:'Deterministic no-I/O provider teaching double'}
];
export function architecture(focus:Focus,candidate:Candidate):{nodes:Node[];edges:Edge[];warnings:string[]} {
 const selected=focus==='intake'?['http','service','menu','domain','repository']:['composer','repository','merchant','payment'];
 const ns=nodes.filter(n=>selected.includes(n.id));
 const edges=observedEdges.filter(e=>selected.includes(e.from)&&selected.includes(e.to));
 const warnings=[
 'All solid edges are observed in one Spring Boot JVM; no remote service exists.',
 'OrderRepository.save and teaching session compute are separate process-local one-key effects, not an ACID workflow.'
 ];
 if(candidate!=='none'){
   ns.push(nodes.find(n=>n.id==='future')!);
   edges.push({
    from:focus==='intake'?'service':'composer',to:'future',
    label:candidate==='merchant'?'hypothetical MERCHANT_ACCEPT over HTTP':'hypothetical provider capture over HTTP',
    type:'HYPOTHETICAL_REMOTE',effect:'New timeout/retry/duplicate/schema/authentication/operational boundaries'
   });
   warnings.push('Dashed remote edge is a proposed future extraction ONLY; no running network code or proof of guarantees.');
 }
 return {nodes:ns,edges,warnings};
}
export const assumptions:Record<Force,{title:string;force:string;requiredEvidence:string;choice:string}> = {
 none:{title:'No measured extraction force',force:'Current single deployable is sufficient for observable use case.',requiredEvidence:'No independent workload, source-owned merchant/payment service or failure-isolation requirement verified.',choice:'KEEP ONE DEPLOYABLE'},
 owner:{title:'Independent ownership',force:'Hypothesis: a separately accountable team owns authoritative merchant decisions and release cadence.',requiredEvidence:'Named owner, durable source, documented API/compatibility, release/incident data and policy approval.',choice:'RECONSIDER; NOT AUTOMATIC EXTRACTION'},
 latency:{title:'Latency or load pressure',force:'Hypothesis: measured saturation and p99 SLO breaches require independently scaling a capability.',requiredEvidence:'Reproducible p50/p95/p99, RPS, capacity, fan-out, deadline budget and A/B deployment benchmark.',choice:'MEASURE LOCAL OPTIMIZATION FIRST'},
 isolation:{title:'Failure isolation',force:'Hypothesis: observed incidents show one runtime fault should be contained to an independent failure domain.',requiredEvidence:'Fault timeline, blast radius, recovery target, cost comparison and realistic process/crash harness.',choice:'COMPARE ISOLATION ALTERNATIVES'},
 security:{title:'Security/regulatory isolation',force:'Hypothesis: real financial credentials or regulatory obligations require separate access boundaries.',requiredEvidence:'Threat model, role/data owner, compliance requirement, credential/isolation plan and verified audit controls.',choice:'ISOLATE ONLY WHAT POLICY REQUIRES'},
 coupling:{title:'Change coupling',force:'Hypothesis: a shared model or dependency cycle causes repeated unrelated regressions.',requiredEvidence:'Measured import cycles, changed-file history, team/release coupling and baseline tests.',choice:'TRY LOCAL MODULE BOUNDARY FIRST'}
};
export type StepKind='COMPUTE'|'LOCAL_WRITE'|'LOCAL_FACT'|'HTTP_ACK'|'COUNTERFACTUAL';
export interface TimelineStep {id:string;who:string;action:string;kind:StepKind;claim:string;after?:string;failure:string}
export const intakeSteps:TimelineStep[]=[
 {id:'command',who:'Client → HTTP',action:'POST /api/orders',kind:'COMPUTE',claim:'Customer requested intake, not merchant acceptance',failure:'Malformed request rejected before a successful record'},
 {id:'controller',who:'OrderController',action:'Map valid HTTP body → PlaceOrderCommand',kind:'COMPUTE',claim:'Transport translation, no Order committed',failure:'Validation failure returns 400'},
 {id:'catalog',who:'PlaceOrderService → MenuCatalog',action:'Synchronous synthetic catalog read',kind:'COMPUTE',claim:'Fixture lookup, no live merchant or inventory',failure:'Unavailable item returns 422'},
 {id:'quote',who:'PlaceOrderService',action:'Calculate quote and immutable Order',kind:'COMPUTE',claim:'Values prepared; no stored record yet',failure:'Invalid quantity, duplicate item, overflow reject'},
 {id:'save',who:'InMemoryOrderRepository',action:'putIfAbsent(OrderId, Order)',kind:'LOCAL_WRITE',claim:'Single process-local create-only identity written; volatile',after:'OrderRequestRecorded only after normal save',failure:'Write-then-throw can leave caller outcome unknown'},
 {id:'fact',who:'PlaceOrderService',action:'Create OrderRequestRecorded',kind:'LOCAL_FACT',claim:'Local post-save fact, not published event or durable log',failure:'A later HTTP loss cannot undo the local record'},
 {id:'response',who:'OrderController → Client',action:'HTTP 201 + Location',kind:'HTTP_ACK',claim:'Client can observe recorded request, PENDING merchant, NOT_STARTED payment',failure:'Lost response + repeated POST can create a second intake'}
];
export const remoteSteps:TimelineStep[]=[
 {id:'call',who:'Hypothetical platform client',action:'Send merchant ACCEPT with operation identity',kind:'COUNTERFACTUAL',claim:'Command transmitted; outcome not guaranteed',failure:'Request may never reach remote owner'},
 {id:'apply',who:'Hypothetical MerchantService',action:'Validate authority, business terms and commit decision',kind:'COUNTERFACTUAL',claim:'Only a durable source-owned commit could establish binding ACCEPT',failure:'May have committed before the reply is lost'},
 {id:'loss',who:'Transport / caller',action:'Response lost / deadline exceeded',kind:'COUNTERFACTUAL',claim:'Caller observes UNKNOWN; timeout is not rejection',failure:'Cannot distinguish not-delivered from committed-lost reply'},
 {id:'retry',who:'Hypothetical platform client',action:'Retry or query using stable operation key',kind:'COUNTERFACTUAL',claim:'Safe retry requires durable owner-enforced dedup and contract',failure:'Without identity a retry might duplicate business work'}
];
export type RemoteOutcome='not-delivered'|'committed-reply-lost'|'confirmed';
export interface DuplicateInput {mode:'current-local'|'remote-proposal';outcome:RemoteOutcome;retry:boolean;dedup:boolean}
export interface DuplicateAssessment {possibleEffects:string;callerKnowledge:string;guard:string;sourceEvidence:string;warning:string}
export function assessDuplicate(x:DuplicateInput):DuplicateAssessment {
 if(x.mode==='current-local')return {
  possibleEffects:'One applied teaching transition; repeated terminal request rejected',
  callerKnowledge:'Local session shows ACCEPTED in one JVM; no real merchant fact',
  guard:'Terminal-state guard + one-key process-local compute',sourceEvidence:'Java 1.1.9 local simulator tests, NOT merchant API',
  warning:'No authenticated merchant, durable idempotency or cross-instance proof.'
 };
 if(x.outcome==='not-delivered')return {
  possibleEffects:x.retry?'First request: 0; retry may establish 0 or 1 effects depending on arrival':'0 effects in this selected hypothetical history',
  callerKnowledge:x.retry?'Unknown until authoritative result is consulted':'Timeout alone does not prove no delivery occurred',
  guard:x.dedup?'Assumed durable dedup would prevent same-key duplication':'No owner-side dedup assumed',
  sourceEvidence:'Counterfactual; not executed against Java or a merchant',warning:'Caller cannot diagnose a not-delivered history from a timeout alone.'
 };
 if(x.outcome==='committed-reply-lost')return {
  possibleEffects:!x.retry?'1 source commit in this stipulated history':x.dedup?'1 commit if the same key is durably recognized':'At least 1; a retry may cause a second effect',
  callerKnowledge:x.retry&&x.dedup?'Durable owner query or same-key response required':'Unknown to caller after lost reply',
  guard:x.dedup?'Hypothetical durable operation identity and atomic dedup':'No dedup guarantee; repeated requests hazardous',
  sourceEvidence:'Counterfactual remote history chosen by learner',warning:'A remote timeout is not proof of rejection or safety to retry.'
 };
 return {
  possibleEffects:x.retry&&!x.dedup?'1 or potentially 2 without owner-side one-shot check':'1 in stipulated confirmed original; duplicate depends on owner contract',
  callerKnowledge:'Initial confirmed reply known; later retry needs its own source evidence',
  guard:x.dedup?'Hypothetical durable same-key dedup':'No durable dedup assumed',
  sourceEvidence:'Counterfactual remote history only',
  warning:'Business one-shot semantics remain unapproved; simulated dedup is not real implementation.'
 };
}
export type Question={id:string;case:string;answers:string[];correct:string;why:string;evidence:string};
export const predictions:Question[]=[
 {id:'actors',case:'Customer, merchant and payment provider are three business actors. How many independent deployables do we *know* exist?',
 answers:['One Spring Boot deployable','Three autonomous microservices','Two data stores'],correct:'One Spring Boot deployable',
 why:'Actors and authority do not determine runtime topology; only intake and local simulation are executable.',evidence:'Observed Java main and ADR 0001/0002'},
 {id:'transaction',case:'Controller calls service, local catalog and repository synchronously. What does that prove?',
 answers:['A synchronous call chain, not one ACID transaction','A distributed Saga','A durable multi-owner commit'],correct:'A synchronous call chain, not one ACID transaction',
 why:'Only the process-local map write has narrow key-level atomicity, and it is volatile.',evidence:'PlaceOrderService and InMemoryOrderRepository'},
 {id:'interface',case:'A Java interface called SimulatedPaymentPort exists. Which capability is verified?',
 answers:['Deterministic local simulator only','Live provider capture','Cross-instance exactly-once payment'],correct:'Deterministic local simulator only',
 why:'There is no network, bank or settlement evidence; the local double maps teaching presets.',evidence:'SimulatedPaymentPort and local adapter'},
 {id:'duplicate',case:'Two local merchant decisions race in one simulated JVM session. What is proven?',
 answers:['One local winner only','Global merchant idempotency','A durable merchant commit'],correct:'One local winner only',
 why:'ConcurrentHashMap.compute serializes the same local key, not external source-owned business effects.',evidence:'LocalCompositionIntegrationTest'},
 {id:'timeout',case:'A future remote merchant ACCEPT times out. What does the caller know?',
 answers:['Outcome unknown pending source evidence','Merchant necessarily rejected','Safe to repeat with new operation key'],correct:'Outcome unknown pending source evidence',
 why:'The source may have committed before its response was lost.',evidence:'Counterfactual network model, NOT Java runtime'},
 {id:'smell',case:'A shared DTO triggers many unrelated changes. Which first proposal is evidence-aligned?',
 answers:['Investigate contracts, imports and a local module boundary','Immediately split three services','Ignore it because monoliths cannot couple'],correct:'Investigate contracts, imports and a local module boundary',
 why:'A code dependency smell alone does not justify transport and independent deployment.',evidence:'ADR 0002 and governance import checks'},
 {id:'force',case:'A real independent merchant owner, measured latency interference and approved policies appear. What next?',
 answers:['Measure alternatives and design a fault-tested source contract','Extract automatically without tests','Declare all local calls distributed-safe'],correct:'Measure alternatives and design a fault-tested source contract',
 why:'Quantified requirements can trigger reconsideration, but extraction remains a hypothesis until verified.',evidence:'ADR 0002 reconsideration gate'}
];
export function recommendation(topology:Topology,force:Force):string {
 if(topology==='current')return 'CURRENT IMPLEMENTATION: one deployable; layered packages and local ports, NOT owner-aligned autonomous modules.';
 if(topology==='modular')return force==='coupling'?'HYPOTHETICAL: targeted package/module rules may contain measured code coupling without adding a network.':'HYPOTHETICAL: a more enforceable modular monolith remains one deployable; no module migration has been implemented.';
 return force==='none'?'NO JUSTIFIED REMOTE EXTRACTION: no measured force or real merchant/payment source exists.':'EVALUATE ONLY: explicit source owner, data/operation contract, quantifiable target and failure experiments are required first.';
}
