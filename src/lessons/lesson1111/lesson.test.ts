import {describe,it,expect} from 'vitest';
import source from '../../../content/lessons/1.1.11.md?raw';
import {lessonSections} from './Lesson1111';
import {cancellationInvariant,inspectQuote,matrix,predictions,race,ruleMatrix,startingQuote} from './model';

describe('Lesson 1.1.11 — evidence-scoped invariant education',()=>{
 it('retains full independent manuscript and 42 deep source topics',()=>{
  expect(lessonSections).toHaveLength(42);
  expect(source.split(/\s+/).length).toBeGreaterThan(10000);
  for(const phrase of ['OrderIntakeInvariants','LocalCompositionInvariants','Bean Validation','@NotNull',
    'CHECK','UNIQUE','FOREIGN KEY','check-then-act','write skew','transaction isolation',
    'POL-08','SUBMITTED_UNKNOWN','database constraint','database exists','invariant builder',
    'three-column rule-to-evidence lab','race explorer','prediction-before-reveal lab',
    'counterexample','PostgreSQL','Staff'])
   expect(source.toLowerCase()).toContain(phrase.toLowerCase());
 });
 it('valid quote is locally recordable with no merchant or SQL claim',()=>{
  const result=inspectQuote(startingQuote);
  expect(result.verdict).toContain('PASSES');
  expect(result.proof).toBe('JAVA_LOCAL_INTAKE');
  expect(result.limits).toContain('direct repository');
 });
 it('individually valid values can violate a multi-field invariant',()=>{
  const mismatch=inspectQuote({...startingQuote,lineCents:2400,quoteCents:2400});
  expect(mismatch.verdict).toContain('REJECTS');
  expect(mismatch.detail).toContain('LINE_TOTAL_MISMATCH');
  const total=inspectQuote({...startingQuote,quoteCents:2400});
  expect(total.detail).toContain('QUOTED_TOTAL_MISMATCH');
  const badQuantity=inspectQuote({...startingQuote,quantity:0});
  expect(badQuantity.detail).toContain('INVALID_QUANTITY');
  const unsafe=inspectQuote({...startingQuote,quantity:20,unitCents:Number.MAX_SAFE_INTEGER});
  expect(unsafe.detail).toContain('UNSAFE_JS_INTEGER');
 });
 it('enforcement layer toggle never invents SQL or a universal repository rule',()=>{
  const app=inspectQuote({...startingQuote,lineCents:2400});
  const direct=inspectQuote({...startingQuote,lineCents:2400,layer:'direct-map'});
  const sql=inspectQuote({...startingQuote,lineCents:2400,layer:'sql-hypothesis'});
  const http=inspectQuote({...startingQuote,lineCents:2400,layer:'http'});
  expect(app.verdict).toContain('REJECTS');
  expect(direct.verdict).toContain('DOES NOT VALIDATE');
  expect(direct.detail).toContain('accepted by the low-level map');
  expect(sql.proof).toBe('NOT_IMPLEMENTED');
  expect(http.verdict).toContain('SHAPE PASSES');
 });
 it('valid-shaped payment after cancellation request is locally rejected unchanged',()=>{
  const deny=cancellationInvariant('CANCELLATION_REQUESTED','SUBMIT_PAYMENT');
  expect(deny.verdict).toContain('CANCEL_RACE');
  expect(deny.detail).toContain('Identical prior Snapshot');
  expect(deny.proof).toBe('JAVA_LOCAL_CLASSROOM');
  expect(cancellationInvariant('CANCELLATION_REQUESTED','REQUEST_CANCELLATION').verdict)
    .toContain('CANCELLATION_STATE');
  expect(cancellationInvariant('ACTIVE','SUBMIT_PAYMENT').verdict).toContain('ELIGIBLE');
 });
 it('rule matrix distinguishes five source/effect classes and all database gaps',()=>{
  expect(matrix).toHaveLength(5);
  for(const rule of matrix){
   expect(ruleMatrix(rule.id)).toEqual(rule);
   expect(rule.database).toContain('NOT IMPLEMENTED');
   expect(rule.counterexample).toBeTruthy();
   expect(rule.source).toBeTruthy();
  }
  expect(ruleMatrix('double-capture').application).toContain('NOT IMPLEMENTED');
 });
 it('unprotected race permits two stale guards and conflicting writes',()=>{
  const r=race('unprotected','ACCEPT','REJECT');
  expect(r.trace).toHaveLength(6);
  expect(r.trace.filter(x=>x.action==='Pure guard passes')).toHaveLength(2);
  expect(r.outcomes).toContain('REJECT');
  expect(r.classification).toBe('PURE_COUNTEREXAMPLE');
 });
 it('same JVM key update and hypothetical SQL conditional commit are not equivalent guarantees',()=>{
  const local=race('local-atomic','REJECT','ACCEPT');
  const sql=race('sql-proposal','REJECT','ACCEPT');
  expect(local.classification).toBe('JAVA_LOCAL_CLASSROOM');
  expect(local.outcomes).toContain('Only first');
  expect(local.remaining).toContain('not cross-JVM');
  expect(sql.classification).toBe('HYPOTHETICAL_SQL');
  expect(sql.remaining).toContain('actual PostgreSQL');
 });
 it('eight prediction questions justify exact supported answers',()=>{
  expect(predictions).toHaveLength(8);
  for(const p of predictions){
   expect(p.choices).toContain(p.correct);
   expect(p.reason.length).toBeGreaterThan(48);
   expect(p.basis.length).toBeGreaterThan(5);
  }
 });
});
