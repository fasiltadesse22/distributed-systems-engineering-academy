import {test,expect} from '@playwright/test';

test('Lesson 1.1.11 has 42 independent source topics and four exact-anchored labs',async({page})=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/#/lesson/1.1.11');
 const lesson=page.getByTestId('lesson-1.1.11');
 await expect(lesson).toBeVisible();
 await expect(lesson.locator('.textbook-topic')).toHaveCount(42);
 await expect(lesson.locator('.textbook-lab')).toHaveCount(4);
 for(const id of ['invariant-builder','invariant-rule-matrix','invariant-race-explorer','invariant-prediction-lab'])
  await expect(lesson.getByTestId(id)).toBeAttached();
 await expect(lesson).toContainText('POL-01');
 await expect(lesson).toContainText('OrderIntakeInvariants');
 expect(errors).toEqual([]);
});
test('quote builder distinguishes valid shape, invalid aggregate and direct map bypass',async({page})=>{
 await page.goto('/#/lesson/1.1.11?section=30');
 const lab=page.getByTestId('invariant-builder');
 await expect(lab).toBeVisible();
 await expect(lab.getByTestId('invariant-builder-result')).toContainText('PASSES');
 await lab.getByRole('button',{name:'Load mismatched line'}).click();
 await expect(lab.getByTestId('invariant-builder-result')).toContainText('LINE_TOTAL_MISMATCH');
 await lab.getByLabel('Invariant enforcement layer').selectOption('direct-map');
 await expect(lab.getByTestId('invariant-builder-result')).toContainText('DOES NOT VALIDATE QUOTE');
 await lab.getByLabel('Invariant enforcement layer').selectOption('sql-hypothesis');
 await expect(lab.getByTestId('invariant-builder-result')).toContainText('NOT IMPLEMENTED');
});
test('builder rejects state-illegal payment despite a well-formed command',async({page})=>{
 await page.goto('/#/lesson/1.1.11?section=30');
 const lab=page.getByTestId('invariant-builder');
 await lab.getByLabel('Invariant builder rule').selectOption('cancellation');
 await expect(lab.getByTestId('invariant-builder-result')).toContainText('CANCEL_RACE');
 await lab.getByLabel('Current teaching journey').selectOption('ACTIVE');
 await expect(lab.getByTestId('invariant-builder-result')).toContainText('ELIGIBLE UNDER EXPLICIT CLASSROOM POLICY');
 await lab.getByLabel('New teaching command').selectOption('REQUEST_CANCELLATION');
 await expect(lab.getByTestId('invariant-builder-result')).toContainText('ELIGIBLE');
});
test('three-column matrix marks absent SQL and external bank evidence',async({page})=>{
 await page.goto('/#/lesson/1.1.11?section=31');
 const lab=page.getByTestId('invariant-rule-matrix');
 await expect(lab).toBeVisible();
 await expect(lab.getByTestId('invariant-matrix-columns')).toContainText('NOT IMPLEMENTED');
 await lab.getByLabel('Invariant evidence rule').selectOption('double-capture');
 await expect(lab.getByTestId('invariant-matrix-truth')).toContainText('Real provider/bank not integrated');
 await expect(lab.getByTestId('invariant-matrix-columns')).toContainText('No provider capture endpoint');
});
test('race modes expose stale-read violation and narrow one JVM guard',async({page})=>{
 await page.goto('/#/lesson/1.1.11?section=32');
 const lab=page.getByTestId('invariant-race-explorer');
 await expect(lab).toBeVisible();
 await expect(lab.getByTestId('invariant-race-result')).toContainText('BOTH GUARDS PASS');
 await lab.getByLabel('Invariant race mechanism').selectOption('local-atomic');
 await expect(lab.getByTestId('invariant-race-result')).toContainText('ONE-JVM');
 await lab.getByLabel('Invariant race mechanism').selectOption('sql-proposal');
 await expect(lab.getByTestId('invariant-race-result')).toContainText('HYPOTHETICAL SQL');
 await expect(lab.getByTestId('invariant-race-result')).toContainText('Requires actual PostgreSQL');
 await lab.getByRole('button',{name:/Enter guarded commit/}).click();
 await expect(lab.getByTestId('invariant-race-result')).toContainText('HYPOTHETICAL SQL');
});
test('prediction, navigation, history and theme preserve preceding lessons',async({page})=>{
 await page.goto('/#/lesson/1.1.11?section=33');
 const lab=page.getByTestId('invariant-prediction-lab');
 await lab.getByRole('radio',{name:'Field-level shape and range only'}).check();
 await lab.getByRole('button',{name:'Reveal causal explanation'}).click();
 await expect(lab.getByTestId('invariant-prediction-result')).toContainText('Correctly scoped');
 await lab.getByLabel('Invariant prediction case').selectOption('4');
 await expect(lab.getByTestId('invariant-prediction-result')).toHaveCount(0);
 await page.getByTestId('course-outline').getByTestId('outline-section-1.1.11-30').click();
 await expect(page).toHaveURL(/lesson\/1\.1\.11\?section=30/);
 await page.goBack();await expect(page).toHaveURL(/lesson\/1\.1\.11\?section=33/);
 await page.getByRole('button',{name:/Switch to light theme|Switch to dark theme/}).click();
 for(const id of ['1.1.7','1.1.9','1.1.10']){
  await page.goto('/#/lesson/'+id);
  await expect(page.getByTestId('lesson-'+id)).toBeVisible();
 }
});
