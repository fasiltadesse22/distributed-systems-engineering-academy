import {test,expect} from '@playwright/test';

test('1.1.12 full source-based 47 topics and 4 contextual labs render without errors',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/#/lesson/1.1.12');
 const lesson=page.getByTestId('lesson-1.1.12');
 await expect(lesson).toBeVisible();
 await expect(lesson.locator('.textbook-topic')).toHaveCount(47);
 await expect(lesson.locator('.textbook-lab')).toHaveCount(4);
 for(const id of ['duplicate-command-ledger','duplicate-retry-timeline','replay-command-family-matrix','replay-prediction-lab'])
  await expect(lesson.getByTestId(id)).toBeAttached();
 await expect(lesson).toContainText('POL-08');
 await expect(lesson).toContainText('LocalCommandReplayService');
 expect(errors).toEqual([]);
});
test('ledger demonstrates first, replay, conflict, new key and reset without claiming real provider effect',async({page})=>{
 await page.goto('/#/lesson/1.1.12?section=38');
 const lab=page.getByTestId('duplicate-command-ledger');
 await expect(lab).toBeVisible();
 await lab.getByRole('button',{name:'Submit delivery'}).click();
 await expect(lab.getByTestId('replay-ledger-result')).toContainText('FIRST APPLIED');
 await lab.getByRole('button',{name:'Submit delivery'}).click();
 await expect(lab.getByTestId('replay-ledger-result')).toContainText('REPLAYED APPLIED');
 await expect(lab.getByTestId('replay-effect-counters')).toContainText('UNKNOWN');
 await lab.getByRole('button',{name:'Change payload under same key'}).click();
 await lab.getByRole('button',{name:'Submit delivery'}).click();
 await expect(lab.getByTestId('replay-ledger-result')).toContainText('PAYLOAD CONFLICT');
 await lab.getByRole('button',{name:'Generate new command ID'}).click();
 await lab.getByRole('button',{name:'Submit delivery'}).click();
 await expect(lab.getByTestId('replay-ledger-result')).toContainText('FIRST REJECTED');
 await lab.getByRole('button',{name:'Clear only local receipts'}).click();
 await expect(lab.getByTestId('replay-ledger-result')).toContainText('RECEIPTS CLEARED');
});
test('real Place Order visual remains negative evidence for repeated POST',async({page})=>{
 await page.goto('/#/lesson/1.1.12?section=38');
 const lab=page.getByTestId('duplicate-command-ledger');
 await lab.getByLabel('Replay command family').selectOption('place');
 await lab.getByRole('button',{name:'Submit delivery'}).click();
 await lab.getByRole('button',{name:'Submit delivery'}).click();
 await expect(lab.getByTestId('replay-ledger-result')).toContainText('HTTP NEW INTAKE');
 await expect(lab.getByTestId('replay-ledger-result')).toContainText('2');
 await expect(lab.getByTestId('replay-evidence-scope')).toContainText('REPEATED POST');
});
test('lost-response timeline separates request and command identity with prediction',async({page})=>{
 await page.goto('/#/lesson/1.1.12?section=39');
 const lab=page.getByTestId('duplicate-retry-timeline');
 await expect(lab).toBeVisible();
 await expect(lab.getByTestId('replay-timeline-steps')).toContainText('C-17');
 await expect(lab.getByTestId('replay-timeline-result')).toContainText('REPLAYED APPLIED');
 await lab.getByLabel('Retry identity choice').selectOption('new');
 await expect(lab.getByTestId('replay-timeline-result')).toContainText('NEW COMMAND REJECTED');
 await lab.getByLabel('Retry identity choice').selectOption('changed');
 await expect(lab.getByTestId('replay-timeline-result')).toContainText('PAYLOAD_CONFLICT');
 await lab.getByLabel('Retry first decision').selectOption('rejected');
 await lab.getByLabel('Retry identity choice').selectOption('stable');
 await expect(lab.getByTestId('replay-timeline-result')).toContainText('REPLAYED REJECTED');
 await lab.getByRole('button',{name:'Next step'}).click();
 await expect(lab.getByTestId('replay-timeline-result')).toContainText('Selected step:');
});
test('five-family selector exposes source boundaries without fake payment guarantees',async({page})=>{
 await page.goto('/#/lesson/1.1.12?section=40');
 const lab=page.getByTestId('replay-command-family-matrix');
 await expect(lab).toBeVisible();
 await expect(lab.getByTestId('replay-family-details')).toContainText('fresh OrderId');
 await lab.getByLabel('Repeat semantics command family').selectOption('refund');
 await expect(lab.getByTestId('replay-family-details')).toContainText('SIMULATED REFUND_PENDING');
 await expect(lab).toContainText('POL-05');
 await lab.getByLabel('Repeat semantics command family').selectOption('payment');
 await expect(lab.getByTestId('replay-family-details')).toContainText('no real charge');
});
test('prediction-before-reveal resets per scenario and preserves desktop navigation',async({page})=>{
 await page.goto('/#/lesson/1.1.12?section=41');
 const lab=page.getByTestId('replay-prediction-lab');
 await lab.getByRole('radio',{name:'Two volatile intake resources, NOT two charges'}).check();
 await lab.getByRole('button',{name:'Reveal cause and evidence'}).click();
 await expect(lab.getByTestId('replay-prediction-result')).toContainText('Correctly scoped');
 await lab.getByLabel('Replay prediction question').selectOption('9');
 await expect(lab.getByTestId('replay-prediction-result')).toHaveCount(0);
 await page.getByTestId('course-outline').getByTestId('outline-section-1.1.12-38').click();
 await expect(page).toHaveURL(/lesson\/1\.1\.12\?section=38/);
 await page.goBack();await expect(page).toHaveURL(/lesson\/1\.1\.12\?section=41/);
 await page.getByRole('button',{name:/Switch to light theme|Switch to dark theme/}).click();
 for(const id of ['1.1.7','1.1.10','1.1.11']){
  await page.goto('/#/lesson/'+id);
  await expect(page.getByTestId('lesson-'+id)).toBeVisible();
 }
});
