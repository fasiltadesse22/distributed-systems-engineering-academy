import {describe,it,expect} from 'vitest';
import source from '../../../content/lessons/1.1.12.md?raw';
import {lessonSections} from './Lesson1112';
import {
 defaultInput,emptyLedger,receive,resetReceiptOnly,retryTrace,families,familyContract,predictions
} from './model';
describe('Lesson 1.1.12 — precise duplicate request and business effect classification',()=>{
 it('has a canonical independent deep manuscript with 47 topics and policy/authority context',()=>{
  expect(lessonSections).toHaveLength(47);
  expect(source.split(/\s+/).length).toBeGreaterThan(11000);
  for(const phrase of ['OrderId','CommandId','PlaceOrderDecisionTest','LocalCommandReplayService',
   'POL-08','same key','different payload','ResponseLost','ConcurrentHashMap.compute',
   'callback','refund','cancel','source authority','retry timeline laboratory',
   'duplicate-command ledger lab','command-family semantics explorer','prediction-before-reveal practice',
   'reset/replay','business effect','Staff'])
   expect(source.toLowerCase()).toContain(phrase.toLowerCase());
 });
 it('same scoped key/payload causes only one local evaluation and one assumed fact',()=>{
  const first=receive(emptyLedger(),defaultInput);
  const repeat=receive(first,defaultInput);
  expect(first.rows.at(-1)?.reception).toBe('FIRST_APPLIED');
  expect(repeat.rows.at(-1)?.reception).toBe('REPLAYED_APPLIED');
  expect(repeat.requests).toBe(2);
  expect(repeat.localEvaluations).toBe(1);
  expect(repeat.appliedFacts).toBe(1);
  expect(Object.keys(repeat.receipts)).toHaveLength(1);
 });
 it('same key different payload conflicts and never executes a new teaching effect',()=>{
  const first=receive(emptyLedger(),defaultInput);
  const conflict=receive(first,{...defaultInput,payload:'SOMETHING_DIFFERENT'});
  expect(conflict.rows.at(-1)?.reception).toBe('PAYLOAD_CONFLICT');
  expect(conflict.appliedFacts).toBe(1);
  expect(conflict.localEvaluations).toBe(1);
 });
 it('same order with new command ID is evaluated by state guard rather than replay',()=>{
  const first=receive(emptyLedger(),defaultInput);
  const second=receive(first,{...defaultInput,commandId:'C-18'});
  expect(second.rows.at(-1)?.reception).toBe('FIRST_REJECTED');
  expect(second.localEvaluations).toBe(2);
  expect(second.appliedFacts).toBe(1);
  expect(Object.keys(second.receipts)).toHaveLength(2);
 });
 it('caller-scope or OrderId difference gives independent command identity',()=>{
  const first=receive(emptyLedger(),defaultInput);
  expect(receive(first,{...defaultInput,callerScope:'other'}).rows.at(-1)?.reception).toBe('FIRST_REJECTED');
  expect(receive(first,{...defaultInput,orderId:'another-order'}).rows.at(-1)?.reception).toBe('FIRST_REJECTED');
 });
 it('lost first reply does not leak outcome; retry on same key replays one local fact',()=>{
  const lost=receive(emptyLedger(),{...defaultInput,delivery:'LOSE_REPLY'});
  expect(lost.rows.at(-1)?.reception).toBe('RESPONSE_LOST');
  expect(lost.rows.at(-1)?.explanation).toContain('LOST');
  const retry=receive(lost,{...defaultInput,delivery:'DELIVER'});
  expect(retry.rows.at(-1)?.reception).toBe('REPLAYED_APPLIED');
  expect(retry.appliedFacts).toBe(1);
 });
 it('receipt reset loses replay knowledge while preserving simulated terminal state',()=>{
  const first=receive(emptyLedger(),defaultInput);
  const cleared=resetReceiptOnly(first);
  expect(cleared.rows.at(-1)?.reception).toBe('RECEIPTS_CLEARED');
  expect(Object.keys(cleared.receipts)).toHaveLength(0);
  const newFirst=receive(cleared,defaultInput);
  expect(newFirst.rows.at(-1)?.reception).toBe('FIRST_REJECTED');
  expect(newFirst.appliedFacts).toBe(1);
  expect(newFirst.localEvaluations).toBe(2);
 });
 it('real Place Order path intentionally creates two distinct intakes for two deliveries',()=>{
  const post={...defaultInput,family:'place' as const,payload:'PLACE_ORDER'};
  const twice=receive(receive(emptyLedger(),post),post);
  expect(twice.localIntakes).toBe(2);
  expect(twice.rows.map(r=>r.reception)).toEqual(['HTTP_NEW_INTAKE','HTTP_NEW_INTAKE']);
  expect(Object.keys(twice.receipts)).toHaveLength(0);
 });
 it('retry timeline distinguishes first rejection, dropped reply, stable and changed identity',()=>{
  const stable=retryTrace('rejected','stable',true);
  expect(stable.steps[2].observation).toContain('UNKNOWN TO CLIENT');
  expect(stable.verdict).toContain('REPLAYED REJECTED');
  expect(stable.localDecisions).toBe(1);
  expect(stable.localFacts).toBe(0);
  expect(retryTrace('applied','new',true).localDecisions).toBe(2);
  expect(retryTrace('applied','changed',true).verdict).toBe('PAYLOAD_CONFLICT');
 });
 it('covers all five command families and explicit missing real external authority',()=>{
  expect(families.map(f=>f.id)).toEqual(['place','merchant','payment','cancel','refund']);
  for(const family of families){
   expect(familyContract(family.id)).toEqual(family);
   expect(family.replay).toBeTruthy();
   expect(family.unresolved).toContain('POL-');
  }
  expect(familyContract('place').actual).toContain('fresh OrderId');
  expect(familyContract('payment').actual).toContain('no real charge');
 });
 it('prediction cases have supported answers and causal explanations',()=>{
  expect(predictions).toHaveLength(10);
  for(const q of predictions){
   expect(q.options).toContain(q.answer);
   expect(q.explanation.length).toBeGreaterThan(40);
   expect(q.source.length).toBeGreaterThan(7);
  }
 });
});
