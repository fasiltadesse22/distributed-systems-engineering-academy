import source from '../../../content/lessons/1.1.11.md?raw';
import TextbookReader,{type EmbeddedLab} from '../shared/TextbookReader';
import {InvariantBuilder,RuleEvidenceMatrix,InvariantRaceExplorer,InvariantPredictionLab} from './Mechanisms';
import './lesson.css';

export const lessonSections=source.split(/(?=^## )/m).filter(s=>s.startsWith('## ')).map((s,index)=>{
 const newline=s.indexOf('\n'),heading=s.slice(3,newline).trim(),dash=heading.indexOf(' — ');
 return {index,stage:dash<0?'Study':heading.slice(0,dash),title:dash<0?heading:heading.slice(dash+3),body:s.slice(newline+1).trim()};
});
const javaImplementation='ccd59f7806e7d4c14dedd05c652d6dadad57c173';
const javaBase='https://github.com/fasiltadesse22/food-ordering-platform-new/blob/'+javaImplementation+'/';
export default function Lesson1111(){
 const labs:Record<number,EmbeddedLab>={
  29:{afterBlock:1,label:'Construct quote and cancellation counterexamples with real enforcement limits',content:<InvariantBuilder/>},
  30:{afterBlock:1,label:'Validation, domain and hypothetical database rule-to-evidence matrix',kind:'illustration',content:<RuleEvidenceMatrix/>},
  31:{afterBlock:1,label:'Check-then-act concurrency compared with one-JVM atomic update',content:<InvariantRaceExplorer/>},
  32:{afterBlock:1,label:'Predict invariant scope and diagnose overbroad guarantees',content:<InvariantPredictionLab/>}
 };
 return <TextbookReader meta={{
  id:'1.1.11',chapterLabel:'03',
  title:<>Invariants, Validation <em>& Database Constraints</em></>,
  subtitle:'Prove what remains true across request shape, domain decisions, local commits and proposed database constraints—without confusing a simulated payment with real financial authority.',
  provenance:'Type A Java invariant enforcement · 89 JUnit local tests · no SQL database or external merchant/payment guarantee',
  sections:lessonSections,labs,
  repoUrl:'https://github.com/fasiltadesse22/distributed-systems-engineering-academy/blob/main/content/lessons/1.1.11.md',
  footer:<div className="textbook-end-links">
   <a href={javaBase+'docs/engineering/LESSON_1_1_11_INVARIANT_ENFORCEMENT_CONTRACT.md'} target="_blank" rel="noreferrer">Exact Java invariant enforcement contract ↗</a>
   <a href={javaBase+'src/main/java/com/academy/foodordering/domain/OrderIntakeInvariants.java'} target="_blank" rel="noreferrer">Real intake quotation invariant ↗</a>
   <a href={javaBase+'src/main/java/com/academy/foodordering/application/simulation/LocalCompositionInvariants.java'} target="_blank" rel="noreferrer">Local teaching composition invariant ↗</a>
   <a href={javaBase+'src/test/java/com/academy/foodordering/application/simulation/InvariantCounterexampleIntegrationTest.java'} target="_blank" rel="noreferrer">Executed Spring counterexample tests ↗</a>
   <a href="https://github.com/fasiltadesse22/distributed-systems-engineering-academy/blob/main/docs/domain/CLUSTER_1_1_LESSON_1_1_5_DECISION_BACKLOG.md" target="_blank" rel="noreferrer">POL-01–POL-10 remain unresolved ↗</a>
  </div>
 }}/>;
}
