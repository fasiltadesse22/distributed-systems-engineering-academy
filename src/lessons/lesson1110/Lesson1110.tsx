import source from '../../../content/lessons/1.1.10.md?raw';
import TextbookReader,{type EmbeddedLab} from '../shared/TextbookReader';
import {ArchitectureDependencyExplorer,CommitBoundaryTimeline,DuplicateCommandExplorer,BoundaryPredictionLab} from './Mechanisms';
import './lesson.css';

export const lessonSections=source.split(/(?=^## )/m).filter(s=>s.startsWith('## ')).map((s,index)=>{
 const newline=s.indexOf('\n'),heading=s.slice(3,newline).trim(),dash=heading.indexOf(' — ');
 return {index,stage:dash<0?'Study':heading.slice(0,dash),title:dash<0?heading:heading.slice(dash+3),body:s.slice(newline+1).trim()};
});
const javaCommit='8ad83fca330e517563bead38e39cb59da42306da';
const javaSource='https://github.com/fasiltadesse22/food-ordering-platform-new/blob/'+javaCommit+'/';
export default function Lesson1110(){
 const labs:Record<number,EmbeddedLab>={
  18:{afterBlock:1,label:'Actual in-process dependencies versus proposed remote seams',kind:'illustration',content:<ArchitectureDependencyExplorer/>},
  19:{afterBlock:1,label:'Local intake commit boundary and hypothetical remote sequence',kind:'illustration',content:<CommitBoundaryTimeline/>},
  21:{afterBlock:1,label:'Duplicate merchant command and lost-response investigation',content:<DuplicateCommandExplorer/>},
  22:{afterBlock:1,label:'Predict the architecture boundary before revealing evidence',content:<BoundaryPredictionLab/>}
 };
 return <TextbookReader meta={{
  id:'1.1.10',chapterLabel:'02',
  title:<>Workflow Boundaries <em>& Collaboration Without Microservices</em></>,
  subtitle:'Choose the right execution, ownership and failure boundaries from actual Java source; model remote ambiguity without pretending microservices already exist.',
  provenance:'Type C architecture analysis · Java ADR 0002, no runtime modifications · observed local and counterfactual remote evidence separately classified',
  sections:lessonSections,labs,
  repoUrl:'https://github.com/fasiltadesse22/distributed-systems-engineering-academy/blob/main/content/lessons/1.1.10.md',
  footer:<div className="textbook-end-links">
   <a href={javaSource+'docs/adr/0002-in-process-collaboration-no-premature-split.md'} target="_blank" rel="noreferrer">Java ADR 0002 — evidence-based no-split decision ↗</a>
   <a href={javaSource+'src/main/java/com/academy/foodordering/application/PlaceOrderService.java'} target="_blank" rel="noreferrer">Actual intake application call sequence ↗</a>
   <a href={javaSource+'src/main/java/com/academy/foodordering/application/simulation/LocalCompositionSimulation.java'} target="_blank" rel="noreferrer">Separate JVM-local classroom composition ↗</a>
   <a href="https://github.com/fasiltadesse22/distributed-systems-engineering-academy/blob/main/docs/domain/CLUSTER_1_1_LESSON_1_1_5_DECISION_BACKLOG.md" target="_blank" rel="noreferrer">Commercial decisions remain unresolved ↗</a>
  </div>
 }}/>;
}
