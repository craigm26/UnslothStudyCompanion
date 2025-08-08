import React from "react";
import { useProgress } from "./ProgressProvider";

export default function Timeline(){
  const p = useProgress();
  const done = Object.keys(p.checklist).filter(k=>p.checklist[k]);
  return (
    <div>
      <p><strong>XP:</strong> {p.xp} • <strong>Streak:</strong> {p.streak} days</p>
      <div>
        <span className="badge">Badges</span>
        <ul>
          {Object.entries(p.badges).map(([k,v])=> v? <li key={k}>{k}</li> : null)}
        </ul>
      </div>
      <div>
        <span className="badge">Completed</span>
        <ul>{done.map(k=> <li key={k}>{k}</li>)}</ul>
      </div>
      <div>
        <span className="badge">Quiz History</span>
        <ul>
          {p.quizzes.slice(-20).reverse().map((q,i)=>(
            <li key={i}>{new Date(q.ts).toLocaleString()} — {q.lessonId}/{q.qid} — {q.correct? "✅":"❌"}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
