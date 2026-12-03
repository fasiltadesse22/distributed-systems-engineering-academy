/** Lesson 1.1.12: deterministic INSTRUCTIONAL models, not Java/network execution. */
export type Family='place'|'merchant'|'payment'|'cancel'|'refund';
export type Evidence='REAL_LOCAL_INTAKE'|'CLASSROOM_SIMULATED'|'HYPOTHETICAL'|'UNKNOWN_EXTERNAL';
export type Reception='FIRST_APPLIED'|'FIRST_REJECTED'|'REPLAYED_APPLIED'|'REPLAYED_REJECTED'|'PAYLOAD_CONFLICT'|'RESPONSE_LOST'|'HTTP_NEW_INTAKE'|'RECEIPTS_CLEARED';
export interface Input {
 family:Family;orderId:string;callerScope:string;commandId:string;payload:string;
 delivery:'DELIVER'|'LOSE_REPLY';
}
export const defaultInput:Input={
 family:'cancel',orderId:'order-O42',callerScope:'untrusted-training-scope',
 commandId:'C-17',payload:'REQUEST_CANCELLATION',delivery:'DELIVER'
};
export interface Stored {payload:string;result:'APPLIED'|'REJECTED'}
export interface Row {request:number;commandId:string;scope:string;reception:Reception;explanation:string;localFactCount:number;localEvaluations:number}
export interface Ledger {
 receipts:Record<string,Stored>;requests:number;localEvaluations:number;
 appliedFacts:number;localIntakes:number;session:'INITIAL'|'CHANGED';
 rows:Row[];
}
export const emptyLedger=():Ledger=>({receipts:{},requests:0,localEvaluations:0,appliedFacts:0,localIntakes:0,session:'INITIAL',rows:[]});
export function receive(before:Ledger,x:Input):Ledger {
 const requests=before.requests+1;
 let {localEvaluations,appliedFacts,localIntakes,session}=before;
 let receipts=before.receipts;
 let reception:Reception;
 let explanation:string;
 if(x.family==='place'){
   // Mirrors actual repeated POST effect count; no idempotent command endpoint.
   localEvaluations++;appliedFacts++;localIntakes++;
   reception='HTTP_NEW_INTAKE';
   explanation='Verified real Java UC-001: another successful POST allocates a fresh OrderId; merchant PENDING and payment NOT_STARTED. The teaching command key is ignored on this real path.';
 } else {
   const key=[x.orderId,x.callerScope,x.commandId].map(z=>JSON.stringify(z)).join('/');
   const stored=receipts[key];
   if(stored){
     if(stored.payload!==x.payload){
       reception='PAYLOAD_CONFLICT';
       explanation='Same scoped command ID but different complete teaching payload: conflict; no underlying session evaluation or new simulated fact.';
     }else{
       reception=stored.result==='APPLIED'?'REPLAYED_APPLIED':'REPLAYED_REJECTED';
       explanation='Matching scoped key and exact teaching payload: cached original local result; no second simulated transition.';
     }
   } else {
     localEvaluations++;
     const result=session==='INITIAL'?'APPLIED':'REJECTED';
     if(result==='APPLIED'){appliedFacts++;session='CHANGED';}
     receipts={...receipts,[key]:{payload:x.payload,result}};
     reception=x.delivery==='LOSE_REPLY'?'RESPONSE_LOST':result==='APPLIED'?'FIRST_APPLIED':'FIRST_REJECTED';
     explanation=x.delivery==='LOSE_REPLY'
       ?'Local first decision was stored but caller reply is LOST. Do not infer success/failure from this returned result; stable retry may recover it.'
       :result==='APPLIED'
         ?'First locally eligible classroom transition: one assumed fact. No real merchant/payment/refund authority.'
         :'New command ID against a terminal/changed teaching state: existing state guard rejects; this is NOT replay.';
   }
 }
 const row:Row={request:requests,commandId:x.commandId,scope:x.callerScope,reception,explanation,localFactCount:appliedFacts,localEvaluations};
 return {...before,receipts,requests,localEvaluations,appliedFacts,localIntakes,session,rows:[...before.rows,row]};
}
export function resetReceiptOnly(before:Ledger):Ledger{
 return {...before,receipts:{},rows:[...before.rows,{
  request:before.requests,commandId:'—',scope:'classroom reset',reception:'RECEIPTS_CLEARED',
  explanation:'Receipt map cleared in teaching model; existing local session state deliberately preserved. Not actual JVM restart, not durable recovery.',
  localFactCount:before.appliedFacts,localEvaluations:before.localEvaluations
 }]};
}
export type RetryCase='applied'|'rejected';
export type RetryIdentity='stable'|'new'|'changed';
export interface TimelineStep {n:number;lane:'Client'|'Local owner'|'Transport';action:string;observation:string;scope:Evidence}
export interface RetryTrace {verdict:string;steps:TimelineStep[];localFacts:number;localDecisions:number;explanation:string}
export function retryTrace(first:RetryCase,identity:RetryIdentity,lose:boolean):RetryTrace{
 const original=first==='applied'?'APPLIED':'REJECTED';
 const retry=identity==='stable'?'REPLAYED '+original:identity==='changed'?'PAYLOAD_CONFLICT':first==='applied'?'NEW COMMAND REJECTED':'NEW COMMAND RE-EVALUATED';
 const localDecisions=identity==='new'?2:1;
 const localFacts=first==='applied'?1:0;
 const steps:TimelineStep[]=[
  {n:1,lane:'Client',action:'Request R-1 carries command C-17 for Order O-42',observation:'New teaching command',scope:'CLASSROOM_SIMULATED'},
  {n:2,lane:'Local owner',action:'Evaluate C-17, store scoped receipt and immutable result',observation:original+' · local assumed fact count '+localFacts,scope:'CLASSROOM_SIMULATED'},
  {n:3,lane:'Transport',action:lose?'Drop R-1 response':'Deliver R-1 response',observation:lose?'UNKNOWN TO CLIENT':'CLIENT SEES '+original,scope:'CLASSROOM_SIMULATED'},
  {n:4,lane:'Client',action:identity==='stable'?'Retry R-2 with original C-17':identity==='new'?'Retry R-2 with NEW C-18':'Retry R-2 with C-17 but CHANGED PAYLOAD',observation:'Same Order O-42',scope:'CLASSROOM_SIMULATED'},
  {n:5,lane:'Local owner',action:identity==='stable'?'Match existing scoped receipt':identity==='changed'?'Detect key/payload conflict':'Evaluate separate new command against current state',observation:retry,scope:'CLASSROOM_SIMULATED'},
  {n:6,lane:'Client',action:'Observe second reply under current teaching contract',observation:retry+'; no bank/merchant source effect observed',scope:'UNKNOWN_EXTERNAL'}
 ];
 return {
  verdict:retry,
  steps,localDecisions,localFacts,
  explanation:identity==='stable'?'The retry did not re-run local action. A stable command key recovers the first result inside this JVM, even if its first reply was lost.':identity==='changed'
    ?'A new payload under a remembered command identity cannot silently substitute intent; new action suppressed.'
    :'A regenerated key is not a replay. The domain guard may reject from changed state, despite the original operation having succeeded.'
 };
}
export interface FamilyContract {id:Family;label:string;owner:string;actual:string;replay:string;newAttempt:string;unresolved:string}
export const families:FamilyContract[]=[
 {id:'place',label:'Place Order',owner:'Platform request intake',actual:'REAL: repeated POST /api/orders creates fresh OrderId and separate volatile intake. No dedup key exposed.',replay:'NOT IMPLEMENTED on real HTTP; classroom ledger does not intercept POST.',newAttempt:'A genuinely separate purchase can have identical basket; intent identity not inferable from payload alone.',unresolved:'POL-08: authenticated scope, retention, key/body conflict, durable result. No payment effect.'},
 {id:'merchant',label:'Merchant Accept',owner:'Future merchant; currently classroom only',actual:'SIMULATED: PENDING → ACCEPTED under assumed merchant source. No external merchant decision.',replay:'Same scoped classroom command can return original Applied without second simulated observation.',newAttempt:'Different command ID evaluated by terminal-state guard; no approval of revised merchant decision.',unresolved:'POL-02: merchant authority, revisions, basket version and durable owner.'},
 {id:'payment',label:'Pay / Capture',owner:'Future provider; currently one simulated PaymentAttemptId',actual:'SIMULATED SUBMITTED_UNKNOWN and capture observations; no real charge.',replay:'Same local command ID/payload replays a simulated decision. An observation with changed preset is a conflict under the original key.',newAttempt:'New source observation of SAME attempt can be legitimate; new payment attempt/capture is not automatically permitted.',unresolved:'POL-01, POL-08 and provider operation ID, capture authority, reconciliation.'},
 {id:'cancel',label:'Request Cancellation',owner:'Customer request and future business approver',actual:'SIMULATED ACTIVE → CANCELLATION_REQUESTED; approval remains separate.',replay:'Same scoped request key returns the original local Applied; new key gets CANCELLATION_STATE from guard.',newAttempt:'New request after state change is not the same as retry; cancellation cutoff cannot be guessed.',unresolved:'POL-03/POL-04: actor, cutoff, merchant/kitchen effect and refund treatment.'},
 {id:'refund',label:'Request Refund',owner:'Future financial liability owner and provider',actual:'SIMULATED REFUND_PENDING/REFUNDED only under explicit teaching assumptions.',replay:'Same request/observation key replays original local outcome without new simulated fact.',newAttempt:'Partial/second authorized refund may be legitimate; distinct key cannot be collapsed blindly.',unresolved:'POL-05–POL-08: liability, amount, operation key, real provider settlement.'}
];
export function familyContract(id:Family):FamilyContract{return families.find(f=>f.id===id)!;}
export interface Question {id:string;scenario:string;options:string[];answer:string;explanation:string;source:string}
export const predictions:Question[]=[
 {id:'double-click',scenario:'Two identical real POST /api/orders produce two OrderIds. What is established?',options:['Two volatile intake resources, NOT two charges','Two successful bank captures','Exactly one customer intent guaranteed'],answer:'Two volatile intake resources, NOT two charges',explanation:'The current Java HTTP contract creates a new OrderId per successful POST; payment remains NOT_STARTED. The business intent was not deduplicated.',source:'PlaceOrderDecisionTest; actual UC-001'},
 {id:'stable-retry',scenario:'Local cancel command C17 applied, reply lost. Matching C17 retried with same payload.',options:['REPLAYED_APPLIED; no second local fact','New successful cancellation with another local fact','Bank refund confirmed'],answer:'REPLAYED_APPLIED; no second local fact',explanation:'The one-JVM receipt map stores the first outcome before simulating transport loss; matching key/payload returns it.',source:'LocalCommandReplayServiceTest; process-local only'},
 {id:'conflict',scenario:'Same scoped C17, but second teaching command has different action/preset.',options:['PAYLOAD_CONFLICT and no action','Silently replace first command','New provider capture guaranteed'],answer:'PAYLOAD_CONFLICT and no action',explanation:'A stable key cannot represent two different intents; the Java wrapper compares the exact complete Command value.',source:'REPLAY_KEY_PAYLOAD_CONFLICT'},
 {id:'regenerate',scenario:'C17 cancellation succeeded; retry mistakenly uses C18.',options:['New command, guard rejects CANCELLATION_STATE','Same result automatically replayed','Real cancellation approval guaranteed'],answer:'New command, guard rejects CANCELLATION_STATE',explanation:'A distinct command ID is not an existing receipt. State guard protects the local transition but does not replay C17.',source:'LocalCompositionSimulation guard'},
 {id:'provider-callback',scenario:'Two observations of one PaymentAttemptId arrive; second is later CONFIRMED after UNKNOWN.',options:['May be new evidence about same attempt, not second capture','Must always be suppressed by attempt ID','Both establish real bank settlement'],answer:'May be new evidence about same attempt, not second capture',explanation:'Observation identity and payment attempt identity differ. This Java path is a deterministic simulator with no bank.',source:'SimulatedPaymentPort; POL-01 unresolved'},
 {id:'reset',scenario:'A fresh local receipt wrapper sees a key previously used against a surviving session.',options:['No cached receipt; command re-evaluated against current local state','Previous response guaranteed durable','Remote exactly-once delivery'],answer:'No cached receipt; command re-evaluated against current local state',explanation:'The receipt map is volatile and scoped to one wrapper instance; reset is not a full process crash test.',source:'LocalCommandReplayServiceTest reset scenario'},
 {id:'two-receipts',scenario:'A UI displays two receipts bearing the same OrderId.',options:['Could be duplicated projection; inspect owner and provider refs','Definitely two different customer purchases','Definitely two bank charges'],answer:'Could be duplicated projection; inspect owner and provider refs',explanation:'Duplicate visible output is not evidence of duplicate owner transition or external financial effect.',source:'Conceptual incident reasoning'},
 {id:'scope',scenario:'Two untrusted users submit the same idempotency key string.',options:['Authentication and scope are required to avoid collisions/leakage','The raw string safely identifies the same person','A local map makes multi-tenant auth unnecessary'],answer:'Authentication and scope are required to avoid collisions/leakage',explanation:'The classroom callerScope is untrusted fixture text, not production authorization.',source:'POL-08 unresolved'},
 {id:'rejected-reply',scenario:'First local refund request is Rejected; its response is deliberately lost.',options:['Matching retry replays the original Rejected result','Timeout proves payment succeeded','The next retry must execute a refund'],answer:'Matching retry replays the original Rejected result',explanation:'Ledger stores the first Applied OR Rejected outcome; caller did not know it before retry.',source:'LocalCommandReplayServiceTest rejected lost reply'},
 {id:'exactly-once',scenario:'One JVM map ensures one first teaching command per key. Which stronger guarantee follows?',options:['No cross-JVM or provider guarantee follows','All external payments execute exactly once','Database recovery is proven'],answer:'No cross-JVM or provider guarantee follows',explanation:'The map is process-local/volatile, no SQL transaction or authenticated provider operation exists.',source:'Java engineering contract and failure matrix'}
];
