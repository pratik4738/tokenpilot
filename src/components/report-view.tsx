"use client";
import {useState} from "react";
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer} from "recharts";
import type {Report} from "../lib/reports";
import LeadForm from "./lead-form";
import PriceAlert from "./price-alert";
import {catalog} from "../data/catalog";
const money=(n:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(n);
export default function ReportView({report,shared=false}:{report:Report;shared?:boolean}){
 const [status,setStatus]=useState("");
 const t=report.result.totals;
 const percent=t.baseline?100*t.savings/t.baseline:0;
 const chart=[{name:"Model downgrade",cost:t.downgrade},{name:"Caching",cost:t.caching},{name:"Batch",cost:t.batching},{name:"Routing",cost:t.routing},{name:"Capacity",cost:t.capacity}];
 return <main className="workspace"><div className="eyebrow">TOKENPILOT / {shared?"SHARED REPORT":"OPTIMIZATION REPORT"}</div><h1>Your cost outlook</h1><p>Calculated from the prices and usage entered for this report.</p>
 <div className="stats">{[["Monthly spend",money(t.baseline)],["Optimized spend",money(t.optimized)],["Monthly savings",money(t.savings)],["Annual savings",money(t.savings*12)]].map(([k,v])=><div className="stat" key={k}><label>{k}</label><strong>{v}</strong></div>)}</div>
 <section className="panel"><h2>Savings by strategy</h2><p>{percent.toFixed(1)}% estimated savings</p><div style={{width:"100%",height:260}}><ResponsiveContainer><BarChart data={chart}><XAxis dataKey="name"/><YAxis/><Tooltip formatter={v=>money(Number(v))}/><Bar dataKey="cost" fill="#087c6a" radius={5}/></BarChart></ResponsiveContainer></div></section>
 <section className="panel"><h2>Savings breakdown</h2>{[["Prompt caching",t.caching],["Batch processing",t.batching],["Illustrative Meterline committed capacity (20%)",t.capacity]].map(([label,value])=><p key={String(label)}>{label} · <b>{money(Number(value))}</b></p>)}</section>
 <section className="panel"><h2>Workload breakdown</h2>{report.result.rows.map(r=><article className="panel" key={r.workload.id}><h3>{r.workload.name}</h3><p>{r.workload.model} · {r.workload.requests.toLocaleString()} requests / month</p><p>{money(r.baseline)} → {money(r.optimized)} · Save {money(r.savings)}</p>{catalog.filter(m=>m.model===r.workload.model&&m.inputPrice===r.workload.inputPrice&&m.outputPrice===r.workload.outputPrice).map(m=><p key={m.model}><a className="accent" href={m.source}>List-price source</a> · Checked {m.verified}</p>)}{r.workload.alternative?.qualityApproved&&<p>Candidate: {r.workload.alternative.model} · {r.workload.alternative.mode==="route"?r.workload.alternative.easyPercent+"% routed":"Full replacement"}. Applied only when list cost is lower.</p>}</article>)}</section>
 {t.savings<50&&<section className="panel"><h2>Relatively efficient setup</h2><p>Estimated monthly savings are below $50. Consider the effort of making changes.</p></section>}
 {t.savings>1000&&<section className="panel"><h2>Your workload could benefit from Meterline committed capacity.</h2>{!shared&&<details><summary>Request a consultation</summary><LeadForm id={report.id} consultation/></details>}</section>}
 <section className="panel"><h2>Share report</h2><button onClick={async()=>{try{await navigator.clipboard.writeText(location.origin+"/share/"+report.id);setStatus("Link copied.");}catch{setStatus("Copy the URL: "+location.origin+"/share/"+report.id);}}}>Copy share link</button><p role="status">{status}</p></section>{!shared&&<><LeadForm id={report.id}/>{t.savings<50&&<PriceAlert id={report.id}/>}</>}</main>
}
