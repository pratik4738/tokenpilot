import {ImageResponse} from "next/og";
import {getReport} from "../../../lib/reports";
export const size={width:1200,height:630};
export const contentType="image/png";
export default async function Image({params}:{params:Promise<{id:string}>}){
 const r=await getReport((await params).id);
 const savings=r?.result.totals.savings??0;
 return new ImageResponse(<div style={{width:"100%",height:"100%",background:"#f1f7f3",color:"#152936",display:"flex",flexDirection:"column",padding:65}}>
 <div style={{fontSize:30,color:"#087c6a"}}>↗ TokenPilot</div>
 <div style={{fontSize:48,marginTop:55}}>How much could your AI workload save?</div>
 <div style={{fontSize:90,color:"#087c6a",marginTop:20}}>${savings.toLocaleString("en-US",{maximumFractionDigits:0})}</div>
 <div style={{fontSize:26}}>Estimated monthly savings · {r?.result.rows.length??0} workloads</div>
 </div>,size);
}
