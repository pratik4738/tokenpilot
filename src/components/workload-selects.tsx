"use client";
import type {Workload} from "../lib/cost-engine";
export default function WorkloadSelects({row,onChange}:{row:Workload;onChange:(k:"provider"|"task"|"quality",v:string)=>void}){
 const options={provider:["OpenAI","Anthropic","Google Gemini","Mistral","DeepSeek","Groq","Other"],task:["Chat","Classification / Extraction","Summarization","Code Generation","RAG / Q&A","Agentic / Multi-step"],quality:["Must stay frontier","Good enough is fine","Cheapest that works"]};
 return <div className="fields">{(Object.keys(options) as (keyof typeof options)[]).map(k=><div className="field" key={k}><label htmlFor={row.id+k}>{k}</label><select id={row.id+k} value={row[k]??options[k][0]} onChange={e=>onChange(k,e.target.value)}>{Array.from(new Set([...options[k],...(row[k]?[row[k]]:[])])).map(v=><option key={v}>{v}</option>)}</select></div>)}</div>
}
