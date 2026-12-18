"use client";
import type {Workload} from "../lib/cost-engine";
type Alternative=NonNullable<Workload["alternative"]>;
export default function AlternativeFields({value,onChange,id}:{value:Alternative|undefined;onChange:(v:Alternative|undefined)=>void;id:string}){
 const initial:Alternative={model:"",inputPrice:0,outputPrice:0,cacheReadPrice:0,batchDiscount:0,mode:"replace",easyPercent:70,qualityApproved:false};
 return <details><summary>Compare an alternative model</summary>
 <label className="check"><input type="checkbox" checked={!!value} onChange={e=>onChange(e.target.checked?initial:undefined)}/> Include alternative</label>
 {value&&<><div className="fields">{([["model","Model identifier"],["inputPrice","Input $ / 1M"],["outputPrice","Output $ / 1M"],["cacheReadPrice","Cache read $ / 1M"],["batchDiscount","Batch discount %"],["easyPercent","Easy requests %"]] as const).map(([key,label])=><div className="field" key={key}><label htmlFor={id+key}>{label}</label><input id={id+key} type={key==="model"?"text":"number"} min={0} max={key==="batchDiscount"||key==="easyPercent"?100:undefined} value={value[key]} onChange={e=>onChange({...value,[key]:key==="model"?e.target.value:Number(e.target.value)})}/></div>)}
 <div className="field"><label htmlFor={id+"mode"}>Strategy</label><select id={id+"mode"} value={value.mode} onChange={e=>onChange({...value,mode:e.target.value as Alternative["mode"]})}><option value="replace">Replace model</option><option value="route">Route easy requests</option></select></div></div>
 <label className="check"><input type="checkbox" checked={value.qualityApproved} onChange={e=>onChange({...value,qualityApproved:e.target.checked})}/> I have evaluated this model for the selected traffic.</label></>}</details>
}
