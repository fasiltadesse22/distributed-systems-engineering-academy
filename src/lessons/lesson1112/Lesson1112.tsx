import source from '../../../content/lessons/1.1.12.md?raw';
import TextbookReader,{type EmbeddedLab} from '../shared/TextbookReader';
import {DuplicateCommandLedger,RetryTimeline,CommandFamilySemantics,DuplicatePredictionLab} from './Mechanisms';
import './lesson.css';

export const lessonSections=source.split(/(?=^## )/m).filter(s=>s.startsWith('## ')).map((s,index)=>{
 const newline=s.indexOf('\n'),heading=s.slice(3,newline).trim(),dash=heading.indexOf(' — ');
 return {index,stage:dash<0?'Study':heading.slice(0,dash),title:dash<0?heading:heading.slice(dash+3),body:s.slice(newline+1).trim()};
});
const javaImplementation='7079ee86dbf1498ad8ea1125d70f2e91b4acb9ba';
const javaBase='https://github.com/fasiltadesse22/food-ordering-platform-new/blob/'+javaImplementation+'/';
export default function Lesson1112(){
 const labs:Record<number,EmbeddedLab>={
  37:{afterBlock:1,label:'Scoped command reception ledger and local effect counters',content:<DuplicateCommandLedger/>},
  38:{afterBlock:1,label:'Lost-response retry chronology with distinct request and command IDs',content:<RetryTimeline/>},
  39:{afterBlock:1,label:'Five command families and source-owned repeat semantics',kind:'illustration',content:<CommandFamilySemantics/>},
  40:{afterBlock:1,label:'Prediction-first duplicate effect and identity challenge',content:<DuplicatePredictionLab/>}
 };
 return <TextbookReader meta={{
  id:'1.1.12',chapterLabel:'03',
  title:<>Repeated Commands <em>& Duplicate Business Effects</em></>,
  subtitle:'Distinguish duplicate deliveries, command identity, repeated transitions, lost replies and external effects; replay locally without pretending orders or bank captures are globally idempotent.',
  provenance:'Type A · Java one-JVM classroom command receipts · real HTTP POST remains non-idempotent · 102 local JUnit · no provider or database',
  sections:lessonSections,labs,
  repoUrl:'https://github.com/fasiltadesse22/distributed-systems-engineering-academy/blob/main/content/lessons/1.1.12.md',
  footer:<div className="textbook-end-links">
   <a href={javaBase+'docs/engineering/LESSON_1_1_12_LOCAL_COMMAND_REPLAY_CONTRACT.md'} target="_blank" rel="noreferrer">Java duplicate command engineering contract ↗</a>
   <a href={javaBase+'src/main/java/com/academy/foodordering/application/simulation/LocalCommandReplayService.java'} target="_blank" rel="noreferrer">Source: actual one-JVM teaching reception ledger ↗</a>
   <a href={javaBase+'src/test/java/com/academy/foodordering/application/simulation/LocalCommandReplayServiceTest.java'} target="_blank" rel="noreferrer">Executed Java duplicate/replay/failure tests ↗</a>
   <a href={javaBase+'src/test/java/com/academy/foodordering/application/PlaceOrderDecisionTest.java'} target="_blank" rel="noreferrer">Real POST creates distinct intakes on retry ↗</a>
   <a href="https://github.com/fasiltadesse22/distributed-systems-engineering-academy/blob/main/docs/domain/CLUSTER_1_1_LESSON_1_1_5_DECISION_BACKLOG.md" target="_blank" rel="noreferrer">Commercial policies POL-01–POL-10 unresolved ↗</a>
  </div>
 }}/>;
}
