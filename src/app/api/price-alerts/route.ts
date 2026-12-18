import {NextResponse} from "next/server";
import {z} from "zod";
import {createClient} from "@supabase/supabase-js";
import {mkdir,writeFile} from "node:fs/promises";
import {randomUUID} from "node:crypto";
import path from "node:path";
import {getReport} from "../../../lib/reports";
export async function POST(req:Request){
 try{
  const p=z.object({email:z.email(),reportId:z.string()}).safeParse(await req.json());
  if(!p.success)return NextResponse.json({error:"Invalid subscription"},{status:400});
  const r=await getReport(p.data.reportId);if(!r)return NextResponse.json({error:"Report not found"},{status:404});
  const row={id:randomUUID(),email:p.data.email.toLowerCase(),models:r.result.rows.map(x=>x.workload.model),active:true};
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(url&&key){const {error}=await createClient(url,key).from("price_alert_subscriptions").insert(row);if(error)throw Error();}
  else{const dir=path.join(process.cwd(),".data","alerts");await mkdir(dir,{recursive:true});await writeFile(path.join(dir,row.id+".json"),JSON.stringify(row));}
  return NextResponse.json({saved:true},{status:201});
 }catch{return NextResponse.json({error:"Unable to save subscription"},{status:500});}
}
