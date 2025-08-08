import React, {useState} from "react";
import { useProgress } from "./ProgressProvider";

type Q = { id:string; q:string; choices:string[]; answer:number; explain?:string };
export default function Quiz({lessonId, items}:{lessonId:string; items:Q[]}){
  const record = useProgress(s=>s.recordQuiz);
  const [picked,setPicked] = useState<Record<string,number>>({});
  const [revealed,setRevealed] = useState(false);

  return (
    <div>
      {items.map((it)=>(
        <div key={it.id} className="quiz-item">
          <p>{it.q}</p>
          {it.choices.map((c,i)=>(
            <label key={i}>
              <input type="radio" name={it.id} onChange={()=>setPicked(p=>({...p,[it.id]:i}))}/>
              {c}
            </label>
          ))}
          {revealed && (
            <p>{picked[it.id]===it.answer? "✅ Correct" : `❌ Correct: ${it.choices[it.answer]}`}{it.explain?` — ${it.explain}`:""}</p>
          )}
        </div>
      ))}
      <button onClick={()=>{
        setRevealed(true);
        items.forEach(it=>{
          const correct = picked[it.id]===it.answer;
          record({ lessonId, qid: it.id, correct, ts: Date.now() });
        });
      }}>Check answers</button>
    </div>
  );
}
