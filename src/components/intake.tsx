"use client";
import {useState} from "react";
import {extractedSchema} from "../lib/intake";
type Extracted=ReturnType<typeof extractedSchema.parse>["workloads"][number];
export default function Intake({onAdd}:{onAdd:(rows:Extracted[])=>void}){
 const [description,setDescription]=useState(""),[rows,setRows]=useState<Extracted[]>([]),[status,setStatus]=useState(""),[busy,setBusy]=useState(false);
 async function analyze(){
  setBusy(true);setRows([]);setStatus("");
  try{const res=await fetch("/api/analyze-intake",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({description})});if(!res.ok)throw Error();const data=extractedSchema.parse(await res.json());setRows(data.workloads);setStatus("Review every field before adding these workloads.");}
  catch{setStatus("We couldn't automatically analyze your description. You can continue by entering your workload manually.");}
  finally{setBusy(false);}
 }
 const keys=["provider","model","requests","input","output","task","quality","repeated","batch"] as const;
 return <section className="panel"><h2>Describe your workload</h2><p>Paste a plain-English description to extract fields for review.</p><label htmlFor="description">Workload description</label><textarea id="description" maxLength={8000} value={description} onChange={e=>setDescription(e.target.value)}/><button disabled={busy||description.length<10} onClick={analyze}>{busy?"Analyzing…":"Analyze My Workload"}</button><p role="status">{status}</p>
 {rows.map((r,i)=><article className="panel" key={i}><h3>Review workload {i+1}</h3><div className="fields">{keys.map(k=><div className="field" key={k}><label htmlFor={k+i}>{k} {r.inferred.includes(k)?"· inferred":""}</label><input id={k+i} value={r[k]??""} onChange={e=>{const numeric=["requests","input","output","repeated","batch"].includes(k);const value=numeric?(e.target.value===""?null:Number(e.target.value)):e.target.value;setRows(old=>old.map((x,j)=>j===i?{...x,[k]:value}:x));}}/></div>)}</div></article>)}
 {rows.length>0&&<button disabled={rows.some(r=>!r.model||r.requests===null||r.input===null||r.output===null||r.repeated===null||r.batch===null)} onClick={()=>{onAdd(rows);setRows([]);setStatus("Reviewed workloads added. Enter prices before calculating.");}}>Confirm and add workloads</button>}</section>
}
