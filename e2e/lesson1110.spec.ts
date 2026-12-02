import {test,expect} from '@playwright/test';

test('1.1.10 full 35-topic reading surface, four stable visual labs and source labels',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/#/lesson/1.1.10');
 const lesson=page.getByTestId('lesson-1.1.10');
 await expect(lesson).toBeVisible();
 await expect(lesson.locator('.textbook-topic')).toHaveCount(35);
 await expect(lesson.locator('.textbook-lab')).toHaveCount(4);
 for(const id of ['boundary-architecture-explorer','boundary-commit-timeline','boundary-duplicate-explorer','boundary-prediction-lab'])
  await expect(lesson.getByTestId(id)).toBeAttached();
 await expect(lesson).toContainText('POL-01');
 expect(errors).toEqual([]);
});

test('architecture explorer distinguishes observed calls and hypothetical remote candidate',async({page})=>{
 await page.goto('/#/lesson/1.1.10?section=19');
 const lab=page.getByTestId('boundary-architecture-explorer');
 await expect(lab).toBeVisible();
 await expect(lab.getByTestId('boundary-current-dependency-graph')).toContainText('PlaceOrderService');
 await expect(lab.getByTestId('boundary-current-dependency-graph')).not.toContainText('Possible independent owner');
 await lab.getByLabel('Remote boundary candidate').selectOption('merchant');
 await expect(lab.getByTestId('boundary-current-dependency-graph')).toContainText('Possible independent owner');
 await expect(lab).toContainText('HYPOTHETICAL REMOTE');
 await lab.getByLabel('Architecture alternative').selectOption('remote');
 await lab.getByLabel('Architecture reconsideration force').selectOption('owner');
 await expect(lab.getByTestId('boundary-architecture-recommendation')).toContainText('EVALUATE ONLY');
 await lab.getByLabel('Boundary call path').selectOption('composition');
 await expect(lab.getByTestId('boundary-current-dependency-graph')).toContainText('LocalCompositionSimulation');
});

test('sequence timeline distinguishes current map save from hypothetical merchant timeout',async({page})=>{
 await page.goto('/#/lesson/1.1.10?section=20');
 const lab=page.getByTestId('boundary-commit-timeline');
 await expect(lab).toBeVisible();
 await expect(lab.getByTestId('boundary-timeline-result')).toContainText('Single process-local');
 await lab.getByLabel('Boundary sequence model').selectOption('remote');
 await lab.getByRole('button',{name:/Response lost/}).click();
 await expect(lab.getByTestId('boundary-timeline-result')).toContainText('UNKNOWN');
 await expect(lab.getByTestId('boundaries-evidence')).toContainText('COUNTERFACTUAL');
});

test('duplicate model explains lost-reply ambiguity, retry and assumed durable dedup',async({page})=>{
 await page.goto('/#/lesson/1.1.10?section=22');
 const lab=page.getByTestId('boundary-duplicate-explorer');
 await expect(lab).toBeVisible();
 await expect(lab.getByTestId('boundary-duplicate-result')).toContainText('one JVM');
 await lab.getByLabel('Duplicate execution context').selectOption('remote-proposal');
 await expect(lab.getByTestId('boundary-duplicate-result')).toContainText('second effect');
 await lab.getByRole('checkbox',{name:/Assume durable owner-enforced/}).check();
 await expect(lab.getByTestId('boundary-duplicate-result')).toContainText('1 commit');
 await lab.getByLabel('Remote command outcome').selectOption('not-delivered');
 await expect(lab.getByTestId('boundary-duplicate-result')).toContainText('retry may establish');
});

test('prediction-first exercise and old lesson link, history and desktop themes',async({page})=>{
 await page.goto('/#/lesson/1.1.10?section=23');
 const lab=page.getByTestId('boundary-prediction-lab');
 await lab.getByRole('radio',{name:'One Spring Boot deployable'}).check();
 await lab.getByRole('button',{name:/Reveal evidence and reasoning/}).click();
 await expect(lab.getByTestId('boundary-prediction-result')).toContainText('Correctly scoped');
 await lab.getByLabel('Boundary prediction question').selectOption('4');
 await expect(lab.getByTestId('boundary-prediction-result')).toHaveCount(0);
 await page.getByTestId('course-outline').getByTestId('outline-section-1.1.10-19').click();
 await expect(page).toHaveURL(/lesson\/1\.1\.10\?section=19/);
 await page.goBack();await expect(page).toHaveURL(/lesson\/1\.1\.10\?section=23/);
 await page.getByRole('button',{name:/Switch to light theme|Switch to dark theme/}).click();
 for(const id of ['1.1.7','1.1.8','1.1.9']){await page.goto('/#/lesson/'+id);
  await expect(page.getByTestId('lesson-'+id)).toBeVisible();}
});
