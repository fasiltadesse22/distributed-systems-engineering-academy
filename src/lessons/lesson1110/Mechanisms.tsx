import {useState} from 'react';
import {
 architecture,assessDuplicate,assumptions,intakeSteps,predictions,recommendation,remoteSteps,
 type Candidate,type DuplicateInput,type Focus,type Force,type Topology
} from './model';
import './lesson.css';

function EvidenceNote({remote=false}:{remote?:boolean}){
 return <p className="l110-truth" data-testid="boundaries-evidence">
  <strong>{remote?'COUNTERFACTUAL REMOTE DESIGN — NOT IMPLEMENTED':'SOURCE-BACKED SINGLE JVM — LIMITED LOCAL EVIDENCE'}</strong>
  <span>Order intake is real but volatile. Merchant and payment decisions are pure or local classroom simulations. POL-01–POL-10 remain unresolved; none of these diagrams executes external effects.</span>
 </p>;
}
const candidates:{id:Candidate;label:string}[]=[
 {id:'none',label:'No hypothetical extraction'},{id:'merchant',label:'Candidate merchant boundary'},{id:'payment',label:'Candidate payment boundary'}
];
const forces:{id:Force;label:string}[]=[
 {id:'none',label:'No measured pressure'},{id:'owner',label:'Independent owner'},{id:'latency',label:'Workload and p99'},{id:'isolation',label:'Failure isolation'},{id:'security',label:'Regulatory/security'},{id:'coupling',label:'Change coupling'}
];
export function ArchitectureDependencyExplorer(){
 const [focus,setFocus]=useState<Focus>('intake');
 const [candidate,setCandidate]=useState<Candidate>('none');
 const [topology,setTopology]=useState<Topology>('current');
 const [force,setForce]=useState<Force>('none');
 const {nodes,edges,warnings}=architecture(focus,candidate);
 const hypothesis=assumptions[force];
 return <figure className="l110-figure" data-testid="boundary-architecture-explorer">
  <figcaption><span className="l110-eyebrow">CURRENT REPOSITORY DEPENDENCIES · HYPOTHETICAL EXTRACTION</span>
   <h3>What actually calls what?</h3>
   <p>Switch paths and proposed seams. Observed synchronous calls retain their real evidence scope; a remote line appears only as a clearly hypothetical alternative.</p>
  </figcaption>
  <div className="l110-controls">
   <label>Current call path<select aria-label="Boundary call path" value={focus} onChange={e=>setFocus(e.target.value as Focus)}>
    <option value="intake">Real order-request intake</option><option value="composition">Opt-in classroom composition</option>
   </select></label>
   <label>Proposed future seam<select aria-label="Remote boundary candidate" value={candidate} onChange={e=>setCandidate(e.target.value as Candidate)}>
    {candidates.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></label>
  </div>
  <div className="l110-diagram" data-testid="boundary-current-dependency-graph">
   {nodes.map(n=><div className={'l110-node '+(n.scope==='HYPOTHETICAL'?'is-hypothetical':'')} key={n.id} data-node={n.id}>
    <small>{n.scope.replaceAll('_',' ')}</small><strong>{n.title}</strong><span>{n.role}</span></div>)}
  </div>
  <h4>Calls, code ownership and actual effects</h4>
  <div className="l110-edges" role="list">{edges.map((e,i)=><div key={i} role="listitem" className={e.type==='HYPOTHETICAL_REMOTE'?'remote':''}>
   <b>{e.from} <span aria-hidden="true">→</span> {e.to}</b>
   <span>{e.label} · {e.type.replaceAll('_',' ')}</span><small>{e.effect}</small>
  </div>)}</div>
  <div className="l110-controls">
   <label>Deployment alternative<select aria-label="Architecture alternative" value={topology} onChange={e=>setTopology(e.target.value as Topology)}>
    <option value="current">Current layered single deployable</option><option value="modular">More enforced modular monolith (hypothesis)</option><option value="remote">Independent services (hypothesis)</option>
   </select></label>
   <label>Reconsideration force<select aria-label="Architecture reconsideration force" value={force} onChange={e=>setForce(e.target.value as Force)}>
    {forces.map(f=><option key={f.id} value={f.id}>{f.label}</option>)}</select></label>
  </div>
  <div className="l110-analysis" data-testid="boundary-architecture-recommendation">
   <strong>{recommendation(topology,force)}</strong>
   <p>{hypothesis.force}</p><p><b>Evidence required:</b> {hypothesis.requiredEvidence}</p><small>{hypothesis.choice}</small>
  </div>
  <ul className="l110-fine">{warnings.map((w,i)=><li key={i}>{w}</li>)}</ul>
  <EvidenceNote remote={candidate!=='none'||topology==='remote'}/>
 </figure>;
}
export function CommitBoundaryTimeline(){
 const [scenario,setScenario]=useState<'intake'|'remote'>('intake'),[step,setStep]=useState(4);
 const steps=scenario==='intake'?intakeSteps:remoteSteps;
 const index=Math.min(step,steps.length-1),item=steps[index];
 return <figure className="l110-figure" data-testid="boundary-commit-timeline">
  <figcaption><span className="l110-eyebrow">ORDERED EXECUTION · COMMIT VERSUS ACKNOWLEDGMENT</span>
   <h3>Find the exact effect boundary</h3>
   <p>The actual Java call timeline differs from the hypothetical remote merchant trace. No sequence is automatically a transaction.</p></figcaption>
  <label className="l110-blocklabel">Sequence model<select aria-label="Boundary sequence model" value={scenario} onChange={e=>{setScenario(e.target.value as 'intake'|'remote');setStep(0)}}>
   <option value="intake">Observed in-process intake</option><option value="remote">Hypothetical remote merchant ACCEPT</option></select></label>
  <ol className="l110-steps" data-testid="boundary-sequence-steps">{steps.map((s,i)=><li key={s.id}>
   <button type="button" aria-current={index===i?'step':undefined} onClick={()=>setStep(i)}>
    <span className="l110-step-no">{String(i+1).padStart(2,'0')}</span><span><strong>{s.action}</strong><small>{s.who}</small></span>
    <em>{s.kind.replaceAll('_',' ')}</em>
   </button></li>)}</ol>
  <div className="l110-nav"><button type="button" disabled={index===0} onClick={()=>setStep(i=>i-1)}>Previous</button>
   <span>Step {index+1} / {steps.length}</span><button type="button" disabled={index===steps.length-1} onClick={()=>setStep(i=>i+1)}>Next</button></div>
  <div className="l110-analysis" data-testid="boundary-timeline-result" role="status">
   <small>{item.kind==='LOCAL_WRITE'?'ONE JVM KEY-LEVEL WRITE':item.kind==='COUNTERFACTUAL'?'HYPOTHETICAL OWNER/TRANSPORT':item.kind.replaceAll('_',' ')}</small>
   <strong>{item.claim}</strong><p><b>Failure point:</b> {item.failure}</p>
   {item.after&&<p><b>Next causal fact:</b> {item.after}</p>}
  </div>
  <EvidenceNote remote={scenario==='remote'}/>
 </figure>;
}
export function DuplicateCommandExplorer(){
 const [input,setInput]=useState<DuplicateInput>({mode:'current-local',outcome:'committed-reply-lost',retry:true,dedup:false});
 const outcome=assessDuplicate(input);
 return <figure className="l110-figure" data-testid="boundary-duplicate-explorer">
  <figcaption><span className="l110-eyebrow">DUPLICATE COMMAND · TIMEOUT AMBIGUITY</span>
   <h3>Called twice does not imply executed twice—or once</h3>
   <p>Compare the existing one-JVM terminal guard with hypothetical remote outcomes. Controls change the causal explanation, not actual Java behavior.</p></figcaption>
  <div className="l110-controls">
   <label>Execution context<select aria-label="Duplicate execution context" value={input.mode}
    onChange={e=>setInput(x=>({...x,mode:e.target.value as DuplicateInput['mode']}))}>
    <option value="current-local">Existing JVM teaching session</option><option value="remote-proposal">Counterfactual remote owner</option></select></label>
   <label>Remote history (unknown to caller)<select aria-label="Remote command outcome" disabled={input.mode==='current-local'} value={input.outcome}
    onChange={e=>setInput(x=>({...x,outcome:e.target.value as DuplicateInput['outcome']}))}>
    <option value="not-delivered">Request never reached owner</option>
    <option value="committed-reply-lost">Owner committed, reply lost</option>
    <option value="confirmed">Owner committed, reply confirmed</option></select></label>
  </div>
  <div className="l110-checkboxes">
   <label><input type="checkbox" checked={input.retry} disabled={input.mode==='current-local'}
    onChange={e=>setInput(x=>({...x,retry:e.target.checked}))}/> Client retries</label>
   <label><input type="checkbox" checked={input.dedup} disabled={input.mode==='current-local'}
    onChange={e=>setInput(x=>({...x,dedup:e.target.checked}))}/> Assume durable owner-enforced same-key dedup (hypothetical)</label>
  </div>
  <div className="l110-analysis" data-testid="boundary-duplicate-result" role="status">
   <small>{input.mode==='current-local'?'TESTED LOCAL MODEL':'COUNTERFACTUAL — NOT EXECUTED'}</small>
   <strong>{outcome.possibleEffects}</strong>
   <p><b>Caller can know:</b> {outcome.callerKnowledge}</p>
   <p><b>Guard/protocol:</b> {outcome.guard}</p>
   <p><b>Source scope:</b> {outcome.sourceEvidence}</p><p>{outcome.warning}</p>
  </div>
  <EvidenceNote remote={input.mode!=='current-local'}/>
 </figure>;
}
export function BoundaryPredictionLab(){
 const [i,setI]=useState(0),[answer,setAnswer]=useState<string|null>(null),[revealed,setRevealed]=useState(false);
 const q=predictions[i];
 return <figure className="l110-figure" data-testid="boundary-prediction-lab">
  <figcaption><span className="l110-eyebrow">PREDICT FIRST · JUSTIFY THE EVIDENCE CLASS</span>
   <h3>Seven Staff-level boundary judgments</h3></figcaption>
  <label className="l110-blocklabel">Question<select aria-label="Boundary prediction question" value={i}
   onChange={e=>{setI(Number(e.target.value));setAnswer(null);setRevealed(false)}}>
   {predictions.map((q,k)=><option key={q.id} value={k}>{k+1}. {q.id}</option>)}</select></label>
  <p className="l110-prompt">{q.case}</p>
  <fieldset className="l110-answers"><legend>Choose the most evidence-supported statement</legend>
   {q.answers.map(option=><label key={option}><input type="radio" checked={answer===option} name="boundary-prediction-answer"
    onChange={()=>{setAnswer(option);setRevealed(false)}}/>{option}</label>)}</fieldset>
  <button type="button" disabled={!answer} onClick={()=>setRevealed(true)}>Reveal evidence and reasoning</button>
  {revealed&&<div className="l110-analysis" data-testid="boundary-prediction-result" role="status">
   <strong>{answer===q.correct?'Correctly scoped architecture claim':'Reconsider evidence and the exact boundary'}</strong>
   <p><b>Expected:</b> {q.correct}.</p><p>{q.why}</p>
   <small>Evidence class: {q.evidence}</small></div>}
  <EvidenceNote remote={i===4}/>
 </figure>;
}
