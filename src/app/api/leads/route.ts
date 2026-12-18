import {NextResponse} from "next/server";
import {z} from "zod";
import {createClient} from "@supabase/supabase-js";
import {Resend} from "resend";
import {getReport} from "../../../lib/reports";
import {mkdir,writeFile} from "node:fs/promises";
import {randomUUID} from "node:crypto";
import path from "node:path";
const schema=z.object({reportId:z.string(),email:z.email().max(254),company:z.string().max(120).optional(),role:z.string().max(120).optional(),spendBand:z.string().max(60).optional()});
export async function POST(req:Request){
 try{
  const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Enter a valid email."},{status:400});
  const d=parsed.data,r=await getReport(d.reportId);if(!r)return NextResponse.json({error:"Report not found."},{status:404});
  const lead={id:randomUUID(),report_id:r.id,email:d.email.toLowerCase(),company_name:d.company||null,role:d.role||null,monthly_spend_band:d.spendBand||null};
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(url&&key){const {error}=await createClient(url,key).from("leads").upsert(lead,{onConflict:"report_id,email"});if(error)return NextResponse.json({error:"Unable to save contact."},{status:400});}
  else{const dir=path.join(process.cwd(),".data","leads");await mkdir(dir,{recursive:true});await writeFile(path.join(dir,lead.id+".json"),JSON.stringify(lead));}
  let sent=false;
  if(process.env.RESEND_API_KEY&&process.env.REPORT_EMAIL_FROM){
   const origin=process.env.APP_URL;
   if(origin){const result=await new Resend(process.env.RESEND_API_KEY).emails.send({from:process.env.REPORT_EMAIL_FROM,to:d.email,subject:"Your TokenPilot report",text:"Monthly estimated savings: $"+r.result.totals.savings.toFixed(2)+"\nAnnual estimated savings: $"+(r.result.totals.savings*12).toFixed(2)+"\nReport: "+origin+"/report/"+r.id});sent=!result.error;}
  }
  return NextResponse.json({saved:true,emailSent:sent});
 }catch{return NextResponse.json({error:"Unable to save contact."},{status:500});}
}
