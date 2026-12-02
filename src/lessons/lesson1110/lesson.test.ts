import {describe,it,expect} from 'vitest';
import source from '../../../content/lessons/1.1.10.md?raw';
import {lessonSections} from './Lesson1110';
import {architecture,assessDuplicate,assumptions,intakeSteps,observedEdges,predictions,
 recommendation,remoteSteps} from './model';

describe('Lesson 1.1.10 — source-backed modularity reasoning',()=>{
 it('preserves independent in-depth manuscript with 35 complete source topics',()=>{
  expect(lessonSections).toHaveLength(35);
  expect(source.split(/\s+/).length).toBeGreaterThan(6000);
  for(const term of ['PlaceOrderService','OrderRepository','SimulatedPaymentPort','ADR','POL-01',
   'business actor','bounded context','commit','latency','repeated','lost response',
   'microservices','modular monolith','failure','p99','Staff','idempotency','banking',
   'no Java production source change']){
   expect(source.toLowerCase()).toContain(term.toLowerCase());
  }
 });
 it('observed graph includes actual Spring boundaries and never a hidden network edge',()=>{
  const a=architecture('intake','none'),s=architecture('composition','none');
  expect(a.nodes.some(n=>n.id==='service')).toBe(true);
  expect(a.nodes.some(n=>n.id==='repository')).toBe(true);
  expect(s.nodes.some(n=>n.id==='payment'&&n.scope==='JAVA_LOCAL_SIMULATION')).toBe(true);
  expect(a.edges.every(e=>e.type!=='HYPOTHETICAL_REMOTE')).toBe(true);
  expect(s.edges.every(e=>e.type!=='HYPOTHETICAL_REMOTE')).toBe(true);
  expect(observedEdges).toHaveLength(7);
 });
 it('remote proposal adds ONLY explicitly labeled counterfactual edge',()=>{
  for(const candidate of ['merchant','payment'] as const){
   const x=architecture('intake',candidate);
   expect(x.edges.filter(e=>e.type==='HYPOTHETICAL_REMOTE')).toHaveLength(1);
   expect(x.nodes.find(n=>n.id==='future')?.scope).toBe('HYPOTHETICAL');
   expect(x.warnings.join(' ')).toContain('no running network code');
  }
 });
 it('real intake timeline orders effect, local fact and HTTP acknowledgment',()=>{
  expect(intakeSteps.map(s=>s.id)).toEqual(['command','controller','catalog','quote','save','fact','response']);
  expect(intakeSteps.findIndex(s=>s.kind==='LOCAL_WRITE')).toBeLessThan(intakeSteps.findIndex(s=>s.kind==='LOCAL_FACT'));
  expect(intakeSteps.findIndex(s=>s.kind==='LOCAL_FACT')).toBeLessThan(intakeSteps.findIndex(s=>s.kind==='HTTP_ACK'));
  expect(intakeSteps.find(s=>s.id==='response')?.failure).toContain('second intake');
  expect(remoteSteps.every(s=>s.kind==='COUNTERFACTUAL')).toBe(true);
 });
 it('one JVM teaching result is not represented as merchant idempotency or durable commit',()=>{
  const d=assessDuplicate({mode:'current-local',outcome:'committed-reply-lost',retry:true,dedup:false});
  expect(d.possibleEffects).toContain('One applied teaching transition');
  expect(d.warning).toContain('No authenticated merchant');
 });
 it('remote lost-response/duplicate has bounded uncertainty and explicit assumptions',()=>{
  const base={mode:'remote-proposal' as const,outcome:'committed-reply-lost' as const,retry:true};
  const noDedup=assessDuplicate({...base,dedup:false});
  expect(noDedup.possibleEffects).toContain('second effect');
  expect(noDedup.callerKnowledge).toContain('Unknown');
  const dedup=assessDuplicate({...base,dedup:true});
  expect(dedup.possibleEffects).toContain('1 commit');
  expect(dedup.sourceEvidence).toContain('Counterfactual');
  const absent=assessDuplicate({mode:'remote-proposal',outcome:'not-delivered',retry:false,dedup:false});
  expect(absent.warning).toContain('timeout alone');
 });
 it('none of the topology toggles falsely claims microservices implemented',()=>{
  expect(recommendation('current','none')).toContain('CURRENT IMPLEMENTATION');
  expect(recommendation('modular','coupling')).toContain('HYPOTHETICAL');
  expect(recommendation('remote','owner')).toContain('EVALUATE ONLY');
  expect(recommendation('remote','none')).toContain('NO JUSTIFIED');
  expect(Object.keys(assumptions)).toHaveLength(6);
 });
 it('seven prediction cases distinguish evidence classes and correctly scoped authority',()=>{
  expect(predictions).toHaveLength(7);
  for(const q of predictions){
   expect(q.answers).toContain(q.correct);
   expect(q.why.length).toBeGreaterThan(35);
   expect(q.evidence).toBeTruthy();
  }
 });
});
