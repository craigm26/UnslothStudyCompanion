import React from "react";
import { useProgress } from "./ProgressProvider";

export default function ExportImport(){
  const exportData = useProgress(s=>s.exportData);
  const importData = useProgress(s=>s.importData);
  return (
    <div className="export-import">
      <button onClick={()=>{
        const blob = new Blob([exportData()], {type:"application/json"});
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "progress.json";
        a.click();
      }}>Export progress</button>

      <label>
        Import:
        <input type="file" accept="application/json" onChange={async (e)=>{
          const file = e.target.files?.[0]; if(!file) return;
          const text = await file.text();
          importData(text);
          alert("Progress imported.");
        }}/>
      </label>
    </div>
  );
}
