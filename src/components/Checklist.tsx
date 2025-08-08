import React from "react";
import { useProgress } from "./ProgressProvider";

export function Check({id, children}:{id:string; children:any}){
  const p = useProgress();
  const checked = p.checklist[id] ?? false;
  return <label><input type="checkbox" checked={checked} onChange={()=>p.toggleItem(id)}/> {children}</label>;
}
