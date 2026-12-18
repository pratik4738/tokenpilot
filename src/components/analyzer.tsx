"use client";
import {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {calculateReport, type Workload} from "../lib/cost-engine";
import Intake from "./intake";
import AlternativeFields from "./alternative";
import {catalog} from "../data/catalog";
import WorkloadSelects from "./workload-selects";
const fresh = (): Workload => ({id:crypto.randomUUID(),name:"Support chat",model:"",requests:0,input:0,output:0,inputPrice:0,outputPrice:0,cacheReadPrice:0,batchDiscount:0,repeated:0,batch:0});
const fields: [Exclude<keyof Workload,"alternative"|"provider"|"task"|"quality">,string][] = [["name","Workload name"],["model","Model identifier"],["requests","Requests / month"],["input","Input tokens / request"],["output","Output tokens / request"],["inputPrice","Input $ / 1M"],["outputPrice","Output $ / 1M"],["cacheReadPrice","Cache read $ / 1M"],["repeated","Repeated input %"],["batch","Batch eligible %"],["batchDiscount","Batch discount %"]];
export default function Analyzer() {
 const [rows,setRows]=useState<Workload[]>([]), [ready,setReady]=useState(false), [committed,setCommitted]=useState(false), [message,setMessage]=useState("");
 const router=useRouter();
 useEffect(()=>{const frame=requestAnimationFrame(()=>{try {const saved=localStorage.getItem("tp-draft");setRows(saved?JSON.parse(saved):[fresh()]);}catch{setRows([fresh()]);} setReady(true)});return ()=>cancelAnimationFrame(frame)},[]);
 useEffect(()=>{if(ready) localStorage.setItem("tp-draft",JSON.stringify(rows))},[rows,ready]);
 const update=(i:number,k:keyof Workload,v:string)=>setRows(old=>old.map((r,j)=>j===i?{...r,[k]:k==="name"||k==="model"?v:Number(v)}:r));
 const submit=async()=>{
  if(!rows.length||rows.some(r=>!r.name.trim()||!r.model.trim()||r.requests<=0||r.input<0||r.output<0||r.repeated>100||r.batch>100||r.batchDiscount>100||r.cacheReadPrice>r.inputPrice)){setMessage("Enter a model, positive request volume and valid prices and percentages for every workload.");return;}
  setMessage("Saving report…");
  try {const res=await fetch("/api/reports",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({workloads:rows,committed})});const data=await res.json();if(!res.ok) throw Error(); router.push("/report/"+data.id);}
  catch{setMessage("Could not save the report. Please try again.");}
 };
 const usage=calculateReport(rows,committed).rows.reduce((s,r)=>s+r.inputTokens+r.outputTokens,0);
 if(!ready)return <p>Loading draft…</p>;
 return <><Intake onAdd={items=>setRows(old=>[...old,...items.map(r=>({...fresh(),name:r.task||"Extracted workload",provider:r.provider||undefined,task:r.task||undefined,quality:r.quality||undefined,model:r.model||"",requests:r.requests??0,input:r.input??0,output:r.output??0,repeated:r.repeated??0,batch:r.batch??0}))])}/><section className="panel"><div className="rowhead"><h2>Workloads</h2><span className="muted">Draft saved locally</span></div>
 <p className="muted">Use your own prices or load a list-price preset. Presets checked December 18, 2026. Zero cache or batch discount means unavailable in this estimate.</p>
 <div className="toolbar">{catalog.map(m=><button key={m.model} className="ghost" onClick={()=>setRows(old=>[...old,{...fresh(),name:m.model,model:m.model,inputPrice:m.inputPrice,outputPrice:m.outputPrice,cacheReadPrice:m.cacheReadPrice,batchDiscount:m.batchDiscount}])}>+ {m.model}</button>)}</div>
 {rows.map((r,i)=><article className="panel" key={r.id}><div className="rowhead"><h3>Workload {i+1}</h3><div className="toolbar"><button className="ghost" onClick={()=>setRows([...rows,{...r,id:crypto.randomUUID()}])}>Duplicate</button><button className="ghost danger" onClick={()=>setRows(rows.filter((_,j)=>j!==i))}>Remove</button></div></div><WorkloadSelects row={r} onChange={(k,v)=>setRows(old=>old.map((x,j)=>j===i?{...x,[k]:v}:x))}/><div className="fields">{fields.map(([k,label])=><div className="field" key={k}><label htmlFor={r.id+k}>{label}</label><input id={r.id+k} type={k==="name"||k==="model"?"text":"number"} min={0} step="any" value={r[k]} onChange={e=>update(i,k,e.target.value)}/></div>)}</div><AlternativeFields id={r.id} value={r.alternative} onChange={v=>setRows(old=>old.map((x,j)=>j===i?{...x,alternative:v}:x))}/></article>)}
 <div className="toolbar"><button onClick={()=>setRows([...rows,fresh()])}>+ Add workload</button><button className="ghost" onClick={()=>{localStorage.setItem("tp-saved",JSON.stringify(rows));setMessage("Draft saved.")}}>Save draft</button><button className="ghost" onClick={()=>{try{const saved=localStorage.getItem("tp-saved");if(!saved)throw Error();setRows(JSON.parse(saved));setMessage("Draft restored.")}catch{setMessage("No saved draft found.")}}}>Restore draft</button><button className="ghost danger" onClick={()=>setRows([fresh()])}>Clear form</button></div></section>
 <section className="panel"><h2>Optimization settings</h2><p>Estimated monthly tokens · {usage.toLocaleString()}</p><label className="check"><input type="checkbox" checked={committed} onChange={e=>setCommitted(e.target.checked)}/> Include illustrative Meterline committed-capacity discount: 20%</label><p className="muted">Batch and cache savings are applied to separate traffic segments. Enter zero for unavailable discounts.</p><button onClick={submit}>Generate report ↗</button><p role="status">{message}</p></section></>
}
