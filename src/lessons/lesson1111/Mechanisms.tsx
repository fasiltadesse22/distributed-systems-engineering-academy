import {useState} from 'react';
import {cancellationInvariant,inspectQuote,matrix,predictions,race,ruleMatrix,startingQuote,
 type Layer,type QuoteInput,type RaceDecision,type RaceMode,type Rule} from './model';
import './lesson.css';

function Scope({hypothesis=false}:{hypothesis?:boolean}){
 return <p className="l111-truth" data-testid="invariant-evidence-scope">
  <strong>{hypothesis?'HYPOTHETICAL DATABASE / CONCURRENCY DESIGN — NOT IMPLEMENTED':'JAVA LOCAL INTAKE OR CLASSROOM SIMULATION — LIMITED EVIDENCE'}</strong>
  <span>These React controls change a deterministic learning model, not Java, PostgreSQL, bank or merchant state. POL-01–POL-10 remain unapproved. Real order intake is process-local and volatile.</span>
 </p>;
}
export function InvariantBuilder(){
 const [kind,setKind]=useState<'quote'|'cancellation'>('quote');
 const [x,setX]=useState<QuoteInput>(startingQuote);
 const [journey,setJourney]=useState<'ACTIVE'|'CANCELLATION_REQUESTED'>('CANCELLATION_REQUESTED');
 const [action,setAction]=useState<'SUBMIT_PAYMENT'|'REQUEST_CANCELLATION'>('SUBMIT_PAYMENT');
 const result=kind==='quote'?inspectQuote(x):cancellationInvariant(journey,action);
 const field=(name:keyof Pick<QuoteInput,'quantity'|'unitCents'|'lineCents'|'quoteCents'>,label:string)=>
  <label>{label}<input type="number" aria-label={label} value={x[name]}
   onChange={e=>setX(v=>({...v,[name]:Number(e.target.value)}))}/></label>;
 return <figure className="l111-figure" data-testid="invariant-builder">
  <figcaption><span className="l111-eyebrow">PREDICATE · OWNER · ENFORCEMENT BOUNDARY</span>
   <h3>Construct a counterexample, not just a valid payload</h3>
   <p>Change an internally assembled quote or the existing teaching journey. The result states the exact enforcement mechanism and bypass—not a fictitious database guarantee.</p></figcaption>
  <div className="l111-controls"><label>Rule to inspect<select aria-label="Invariant builder rule" value={kind}
   onChange={e=>setKind(e.target.value as 'quote'|'cancellation')}>
   <option value="quote">Recordable Order quotation</option><option value="cancellation">Simulated payment after cancellation</option>
  </select></label>
  {kind==='quote'&&<label>Enforcement boundary<select aria-label="Invariant enforcement layer" value={x.layer}
    onChange={e=>setX(v=>({...v,layer:e.target.value as Layer}))}>
   <option value="http">HTTP request shape</option><option value="application">Real application pre-save check</option>
   <option value="direct-map">Direct volatile repository bypass</option><option value="sql-hypothesis">PostgreSQL constraint (not implemented)</option>
  </select></label>}</div>
  {kind==='quote'?<div className="l111-inputs" data-testid="invariant-quote-controls">
   {field('quantity','Quantity')}
   {field('unitCents','Unit price, cents')}
   {field('lineCents','Recorded line amount, cents')}
   {field('quoteCents','Recorded quote total, cents')}
   <label>Item code<input aria-label="Item code" value={x.itemCode} onChange={e=>setX(v=>({...v,itemCode:e.target.value}))}/></label>
   <button type="button" onClick={()=>setX({...startingQuote,lineCents:2400,quoteCents:2400})}>Load mismatched line</button>
   <button type="button" onClick={()=>setX(startingQuote)}>Reset valid snapshot</button>
  </div>:<div className="l111-controls">
   <label>Current teaching journey<select aria-label="Current teaching journey" value={journey}
    onChange={e=>setJourney(e.target.value as typeof journey)}>
    <option value="ACTIVE">ACTIVE</option><option value="CANCELLATION_REQUESTED">CANCELLATION_REQUESTED</option>
   </select></label>
   <label>New teaching command<select aria-label="New teaching command" value={action}
    onChange={e=>setAction(e.target.value as typeof action)}>
    <option value="SUBMIT_PAYMENT">SUBMIT_PAYMENT</option><option value="REQUEST_CANCELLATION">REQUEST_CANCELLATION</option>
   </select></label>
  </div>}
  <div className="l111-analysis" data-testid="invariant-builder-result" role="status">
   <small>{result.proof.replaceAll('_',' ')}</small>
   <strong>{result.verdict}</strong>
   <p><b>Predicate:</b> {result.predicate}</p><p><b>Enforcement:</b> {result.mechanism}</p>
   <p><b>Reason:</b> {result.detail}</p><p><b>Remaining limitation:</b> {result.limits}</p>
  </div><Scope hypothesis={kind==='quote'&&x.layer==='sql-hypothesis'}/>
 </figure>;
}
export function RuleEvidenceMatrix(){
 const [selected,setSelected]=useState<Rule>('quote');
 const rule=ruleMatrix(selected);
 return <figure className="l111-figure" data-testid="invariant-rule-matrix">
  <figcaption><span className="l111-eyebrow">RULE → OWNER → MECHANISM → EVIDENCE → BYPASS</span>
   <h3>Which layer can actually enforce this claim?</h3>
   <p>Changing the rule changes what is known. Application checks, pure teaching models, in-memory map atomics and nonexistent SQL constraints are not interchangeable.</p></figcaption>
  <label className="l111-blocklabel">Rule or incident<select aria-label="Invariant evidence rule" value={selected}
   onChange={e=>setSelected(e.target.value as Rule)}>
   {matrix.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
  <div className="l111-matrix" data-testid="invariant-matrix-columns">
   <div><small>01 · REQUEST VALIDATION</small><strong>Does the body shape pass?</strong><p>{rule.http}</p></div>
   <div><small>02 · DOMAIN / APPLICATION</small><strong>Is the decision or local state legal?</strong><p>{rule.application}</p></div>
   <div><small>03 · DATABASE CONSTRAINT</small><strong>Can a real database reject the write?</strong><p>{rule.database}</p></div>
  </div>
  <div className="l111-analysis" data-testid="invariant-matrix-truth">
   <strong>{rule.name}</strong><p><b>Source authority:</b> {rule.source}</p>
   <p><b>Counterexample:</b> {rule.counterexample}</p>
   <p><b>Limit:</b> No SQL database or provider integration was added in this lesson.</p>
  </div><Scope hypothesis/>
 </figure>;
}
export function InvariantRaceExplorer(){
 const [mode,setMode]=useState<RaceMode>('unprotected');
 const [first,setFirst]=useState<RaceDecision>('ACCEPT');
 const [second,setSecond]=useState<RaceDecision>('REJECT');
 const [step,setStep]=useState(0);
 const result=race(mode,first,second);
 const active=Math.min(step,result.trace.length-1);
 return <figure className="l111-figure" data-testid="invariant-race-explorer">
  <figcaption><span className="l111-eyebrow">TWO READERS · ONE PENDING STATE · COMMIT BOUNDARY</span>
   <h3>When both guards pass, who actually wins?</h3>
   <p>Inspect an unprotected check-then-act race, the actual one-JVM same-key teaching update, or a database conditional-write proposal.</p></figcaption>
  <div className="l111-controls">
   <label>Concurrency mechanism<select aria-label="Invariant race mechanism" value={mode}
    onChange={e=>{setMode(e.target.value as RaceMode);setStep(0)}}>
    <option value="unprotected">Unprotected check then write (counterfactual)</option>
    <option value="local-atomic">Actual one-JVM same-key compute</option>
    <option value="sql-proposal">Hypothetical database conditional update</option></select></label>
   <label>Writer A decision<select aria-label="Writer A decision" value={first}
    onChange={e=>{setFirst(e.target.value as RaceDecision);setStep(0)}}>
    <option value="ACCEPT">ACCEPT</option><option value="REJECT">REJECT</option></select></label>
   <label>Writer B decision<select aria-label="Writer B decision" value={second}
    onChange={e=>{setSecond(e.target.value as RaceDecision);setStep(0)}}>
    <option value="REJECT">REJECT</option><option value="ACCEPT">ACCEPT</option></select></label>
  </div>
  <ol className="l111-timeline" data-testid="invariant-race-timeline">
   {result.trace.map((s,i)=><li key={s.at}>
    <button type="button" aria-current={i===active?'step':undefined} onClick={()=>setStep(i)}>
     <b>{String(s.at).padStart(2,'0')}</b><span><strong>{s.actor}</strong><small>{s.action}</small></span>
     <em>{s.observed}</em></button>
   </li>)}</ol>
  <div className="l111-nav"><button type="button" disabled={active===0} onClick={()=>setStep(x=>x-1)}>Previous step</button>
   <span>{active+1}/{result.trace.length}</span>
   <button type="button" disabled={active===result.trace.length-1} onClick={()=>setStep(x=>x+1)}>Next step</button></div>
  <div className="l111-analysis" data-testid="invariant-race-result" role="status">
   <small>{result.classification.replaceAll('_',' ')}</small><strong>{result.label}</strong>
   <p>{result.outcomes}</p><p><b>Mechanism:</b> {result.mechanism}</p>
   <p><b>Unsupported:</b> {result.remaining}</p></div>
  <Scope hypothesis={mode!=='local-atomic'}/>
 </figure>;
}
export function InvariantPredictionLab(){
 const [q,setQ]=useState(0),[answer,setAnswer]=useState<string|null>(null),[shown,setShown]=useState(false);
 const question=predictions[q];
 return <figure className="l111-figure" data-testid="invariant-prediction-lab">
  <figcaption><span className="l111-eyebrow">PREDICT · CLASSIFY EVIDENCE · REVEAL</span>
   <h3>Can you defend the precise guarantee?</h3></figcaption>
  <label className="l111-blocklabel">Scenario<select aria-label="Invariant prediction case" value={q}
   onChange={e=>{setQ(Number(e.target.value));setAnswer(null);setShown(false)}}>
   {predictions.map((x,i)=><option key={x.id} value={i}>{i+1}. {x.id}</option>)}</select></label>
  <p className="l111-question">{question.claim}</p>
  <fieldset className="l111-answers"><legend>Choose the narrowest supported answer</legend>
   {question.choices.map(option=><label key={option}><input type="radio" name="invariant-answer" checked={answer===option}
    onChange={()=>{setAnswer(option);setShown(false)}}/>{option}</label>)}</fieldset>
  <button type="button" disabled={!answer} onClick={()=>setShown(true)}>Reveal causal explanation</button>
  {shown&&<div className="l111-analysis" data-testid="invariant-prediction-result" role="status">
   <strong>{answer===question.correct?'Correctly scoped':'Revisit the enforcement boundary'}</strong>
   <p><b>Supported answer:</b> {question.correct}</p><p>{question.reason}</p>
   <small>{question.basis}</small></div>}
  <Scope hypothesis={q===4||q===6}/>
 </figure>;
}
