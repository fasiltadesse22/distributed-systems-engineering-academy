import {useState} from 'react';
import {
 defaultInput,emptyLedger,families,familyContract,predictions,receive,resetReceiptOnly,retryTrace,
 type Family,type Input,type RetryCase,type RetryIdentity
} from './model';
import './lesson.css';

function Scope({real=false}:{real?:boolean}){
 return <p className="l112-truth" data-testid="replay-evidence-scope">
  <strong>{real?'REAL UC-001 INTAKE — REPEATED POST STILL CREATES DISTINCT ORDERS':'ONE-JVM CLASSROOM SIMULATION — NO EXTERNAL EFFECT'}</strong>
  <span>React controls do not call Java. Java replay is opt-in and process-local; caller scopes are untrusted and POL-01–POL-10 unresolved. No SQL durability, merchant acceptance, bank capture, refund or exactly-once effect is established.</span>
 </p>;
}
const defaults:Record<Family,string>={
 place:'PLACE_ORDER',merchant:'MERCHANT_ACCEPT',payment:'SUBMIT_PAYMENT',
 cancel:'REQUEST_CANCELLATION',refund:'REQUEST_REFUND'
};
export function DuplicateCommandLedger(){
 const [x,setX]=useState<Input>(defaultInput);
 const [state,setState]=useState(emptyLedger);
 const latest=state.rows.at(-1);
 function changeFamily(value:Family){
  setX({...defaultInput,family:value,payload:defaults[value]});
  setState(emptyLedger());
 }
 const submit=()=>setState(v=>receive(v,x));
 return <figure className="l112-figure" data-testid="duplicate-command-ledger">
  <figcaption><span className="l112-eyebrow">TRANSPORT DELIVERY · COMMAND RECEIPT · LOCAL EFFECT</span>
   <h3>Which thing was duplicated?</h3>
   <p>Repeat one scoped command, reuse its key with new intent, or issue a different command. Count requests separately from local decisions and simulated effects.</p></figcaption>
  <div className="l112-controls">
   <label>Command family<select aria-label="Replay command family" value={x.family} onChange={e=>changeFamily(e.target.value as Family)}>
    {families.map(f=><option key={f.id} value={f.id}>{f.label}</option>)}</select></label>
   <label>Reply delivery<select aria-label="Replay reply delivery" value={x.delivery}
    onChange={e=>setX(v=>({...v,delivery:e.target.value as Input['delivery']}))}>
    <option value="DELIVER">Return first local decision</option><option value="LOSE_REPLY">Lose reply after local decision</option>
   </select></label>
  </div>
  <div className="l112-inputs">
   <label>Order identity<input aria-label="Replay Order ID" value={x.orderId} onChange={e=>setX(v=>({...v,orderId:e.target.value}))}/></label>
   <label>Caller scope (unauthenticated)<input aria-label="Replay caller scope" value={x.callerScope} onChange={e=>setX(v=>({...v,callerScope:e.target.value}))}/></label>
   <label>Command ID<input aria-label="Replay command ID" value={x.commandId} onChange={e=>setX(v=>({...v,commandId:e.target.value}))}/></label>
   <label>Teaching payload<input aria-label="Replay command payload" value={x.payload} onChange={e=>setX(v=>({...v,payload:e.target.value}))}/></label>
  </div>
  <div className="l112-actions">
   <button type="button" onClick={submit}>Submit delivery</button>
   <button type="button" onClick={()=>setX(v=>({...v,commandId:v.commandId+'-NEW'}))}>Generate new command ID</button>
   <button type="button" onClick={()=>setX(v=>({...v,payload:v.payload+'-CHANGED'}))}>Change payload under same key</button>
   <button type="button" onClick={()=>setState(v=>resetReceiptOnly(v))}>Clear only local receipts</button>
   <button type="button" onClick={()=>{setX(defaultInput);setState(emptyLedger())}}>Reset scenario</button>
  </div>
  <div className="l112-counts" data-testid="replay-effect-counters">
   <div><small>Deliveries</small><strong>{state.requests}</strong></div>
   <div><small>Local evaluations</small><strong>{state.localEvaluations}</strong></div>
   <div><small>Simulated facts / intake</small><strong>{state.appliedFacts}</strong></div>
   <div><small>Real external effects</small><strong>UNKNOWN</strong></div>
  </div>
  {latest&&<div className="l112-analysis" data-testid="replay-ledger-result" role="status">
   <small>{x.family==='place'?'REAL LOCAL INTAKE NEGATIVE EVIDENCE':'CLASSROOM MODEL / NOT EXECUTED JAVA'}</small>
   <strong>{latest.reception.replaceAll('_',' ')}</strong>
   <p>{latest.explanation}</p>
   <p><b>Receipt slots:</b> {Object.keys(state.receipts).length} · <b>New intake representations:</b> {state.localIntakes} · <b>Local session:</b> {state.session}</p>
  </div>}
  <ol className="l112-history" data-testid="replay-ledger-history">
   {state.rows.slice(-7).map((r,i)=><li key={i}><span>{r.commandId}</span><strong>{r.reception.replaceAll('_',' ')}</strong><small>facts {r.localFactCount}</small></li>)}
  </ol>
  <Scope real={x.family==='place'}/>
 </figure>;
}
export function RetryTimeline(){
 const [first,setFirst]=useState<RetryCase>('applied');
 const [identity,setIdentity]=useState<RetryIdentity>('stable');
 const [lose,setLose]=useState(true);
 const [index,setIndex]=useState(0);
 const result=retryTrace(first,identity,lose),pos=Math.min(index,result.steps.length-1);
 return <figure className="l112-figure" data-testid="duplicate-retry-timeline">
  <figcaption><span className="l112-eyebrow">REQUEST R-1 / R-2 · COMMAND C-17 / C-18 · ORDER O-42</span>
   <h3>Where did the response disappear?</h3>
   <p>Track client-visible uncertainty separately from the actual local teaching decision. Only a stable-key retry can retrieve the cached first response.</p></figcaption>
  <div className="l112-controls">
   <label>First local decision<select aria-label="Retry first decision" value={first} onChange={e=>{setFirst(e.target.value as RetryCase);setIndex(0)}}>
    <option value="applied">APPLIED · one simulated fact</option><option value="rejected">REJECTED · no success fact</option></select></label>
   <label>Retry identity<select aria-label="Retry identity choice" value={identity} onChange={e=>{setIdentity(e.target.value as RetryIdentity);setIndex(0)}}>
    <option value="stable">Same C-17, same payload</option><option value="new">New command C-18</option>
    <option value="changed">Same C-17, different payload</option></select></label>
   <label>First reply<select aria-label="Retry first reply" value={lose?'lost':'delivered'}
    onChange={e=>{setLose(e.target.value==='lost');setIndex(0)}}>
    <option value="lost">Transport drops reply</option><option value="delivered">Reply delivered</option></select></label>
  </div>
  <ol className="l112-timeline" data-testid="replay-timeline-steps">
   {result.steps.map((step,i)=><li key={step.n}><button type="button" aria-current={i===pos?'step':undefined}
    onClick={()=>setIndex(i)}>
    <b>{String(step.n).padStart(2,'0')}</b>
    <span><strong>{step.lane}</strong><small>{step.action}</small></span>
    <em>{step.observation}</em>
   </button></li>)}</ol>
  <div className="l112-nav"><button disabled={pos===0} type="button" onClick={()=>setIndex(n=>n-1)}>Previous step</button>
   <span>Step {pos+1} of {result.steps.length}</span><button disabled={pos===result.steps.length-1} type="button" onClick={()=>setIndex(n=>n+1)}>Next step</button></div>
  <div className="l112-analysis" data-testid="replay-timeline-result">
   <small>PURE CLASSROOM CAUSAL TRACE</small><strong>{result.verdict}</strong>
   <p>{result.explanation}</p><p>Local evaluations: {result.localDecisions} · Simulated facts: {result.localFacts} · External bank effects: **unobservable**</p>
   <p>Selected step: {result.steps[pos].observation}</p>
  </div><Scope/>
 </figure>;
}
export function CommandFamilySemantics(){
 const [selected,setSelected]=useState<Family>('place');
 const d=familyContract(selected);
 return <figure className="l112-figure" data-testid="replay-command-family-matrix">
  <figcaption><span className="l112-eyebrow">PLACE · ACCEPT · PAY · CANCEL · REFUND</span>
   <h3>What should a repeat mean for this business command?</h3>
   <p>Do not apply a single replay rule to five distinct effects. The matrix shows actual source status, classroom handling and required approval.</p></figcaption>
  <label className="l112-blocklabel">Command family<select aria-label="Repeat semantics command family" value={selected}
   onChange={e=>setSelected(e.target.value as Family)}>
   {families.map(f=><option key={f.id} value={f.id}>{f.label}</option>)}</select></label>
  <div className="l112-matrix" data-testid="replay-family-details">
   <div><small>OWNER AND REAL STATUS</small><strong>{d.owner}</strong><p>{d.actual}</p></div>
   <div><small>SAME SCOPED COMMAND RECEPTION</small><strong>Replay or unchanged result</strong><p>{d.replay}</p></div>
   <div><small>DIFFERENT KEY / NEW INTENT</small><strong>Re-evaluate under owner rules</strong><p>{d.newAttempt}</p></div>
  </div>
  <div className="l112-analysis"><strong>Unresolved policy and missing evidence</strong><p>{d.unresolved}</p>
   <p>No production Idempotency-Key HTTP contract, provider capture or settlement exists.</p></div>
  <Scope real={selected==='place'}/>
 </figure>;
}
export function DuplicatePredictionLab(){
 const [index,setIndex]=useState(0);
 const [answer,setAnswer]=useState<string|null>(null);
 const [reveal,setReveal]=useState(false);
 const q=predictions[index];
 return <figure className="l112-figure" data-testid="replay-prediction-lab">
  <figcaption><span className="l112-eyebrow">PREDICT BEFORE REVEAL · IDENTIFY THE EFFECT OWNER</span>
   <h3>What really happened twice?</h3></figcaption>
  <label className="l112-blocklabel">Counterexample<select aria-label="Replay prediction question" value={index}
   onChange={e=>{setIndex(Number(e.target.value));setAnswer(null);setReveal(false)}}>
   {predictions.map((p,i)=><option key={p.id} value={i}>{i+1}. {p.id}</option>)}</select></label>
  <p className="l112-question">{q.scenario}</p>
  <fieldset className="l112-answers"><legend>Choose the narrowest defensible statement</legend>
   {q.options.map(option=><label key={option}><input type="radio" name="replay-prediction" checked={answer===option}
     onChange={()=>{setAnswer(option);setReveal(false)}}/>{option}</label>)}</fieldset>
  <button type="button" disabled={!answer} onClick={()=>setReveal(true)}>Reveal cause and evidence</button>
  {reveal&&<div className="l112-analysis" data-testid="replay-prediction-result" role="status">
   <strong>{answer===q.answer?'Correctly scoped':'Reconsider identity and source authority'}</strong>
   <p><b>Supported conclusion:</b> {q.answer}</p><p>{q.explanation}</p><small>Evidence: {q.source}</small>
  </div>}
  <Scope/>
 </figure>;
}
