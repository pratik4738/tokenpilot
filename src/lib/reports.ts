import {z} from "zod";
import {randomUUID} from "node:crypto";
import {mkdir,readFile,writeFile} from "node:fs/promises";
import path from "node:path";
import {createClient} from "@supabase/supabase-js";
import {calculateReport} from "./cost-engine";
const number=z.number().finite().min(0).max(1e12);
const percent=number.max(100);
export const workloadSchema=z.object({
 id:z.string().max(100),name:z.string().min(1).max(120),model:z.string().min(1).max(120),
 requests:number,input:number,output:number,inputPrice:number,outputPrice:number,
 cacheReadPrice:number,repeated:percent,batch:percent,batchDiscount:percent,
 provider:z.string().max(80).optional(),task:z.string().max(80).optional(),quality:z.string().max(80).optional(),
 alternative:z.object({model:z.string().min(1).max(120),inputPrice:number,outputPrice:number,cacheReadPrice:number,batchDiscount:percent,mode:z.enum(["replace","route"]),easyPercent:percent,qualityApproved:z.boolean()}).optional()
}).refine(w=>w.cacheReadPrice<=w.inputPrice,{message:"Cache read price exceeds input price"});
export const requestSchema=z.object({workloads:z.array(workloadSchema).min(1).max(50),committed:z.boolean().default(false)});
export type Report={id:string;createdAt:string;result:ReturnType<typeof calculateReport>;committed:boolean};
function database(){
 const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 return url&&key?createClient(url,key,{auth:{persistSession:false}}):null;
}
export async function saveReport(data:z.infer<typeof requestSchema>):Promise<Report>{
 const report:Report={id:randomUUID(),createdAt:new Date().toISOString(),result:calculateReport(data.workloads,data.committed),committed:data.committed};
 const db=database();
 if(db){const {error}=await db.from("reports").insert({id:report.id,payload:report,created_at:report.createdAt});if(error)throw Error("Storage unavailable");}
 else {const dir=path.join(process.cwd(),".data","reports");await mkdir(dir,{recursive:true});await writeFile(path.join(dir,report.id+".json"),JSON.stringify(report));}
 return report;
}
export async function getReport(id:string):Promise<Report|null>{
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))return null;
 const db=database();
 if(db){const {data,error}=await db.from("reports").select("payload").eq("id",id).maybeSingle();return error?null:(data?.payload as Report|null);}
 try{return JSON.parse(await readFile(path.join(process.cwd(),".data","reports",id+".json"),"utf8"));}catch{return null;}
}
