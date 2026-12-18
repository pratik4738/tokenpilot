import {NextResponse} from "next/server";
import OpenAI from "openai";
import {createClient} from "@supabase/supabase-js";
import {z} from "zod";
import {systemPrompt,extractedSchema,intakeJsonSchema} from "../../../lib/intake";
const fallback="We couldn't automatically analyze your description. You can continue by entering your workload manually.";
export async function POST(req:Request){
 try{
  const parsed=z.object({description:z.string().min(10).max(8000)}).safeParse(await req.json());
  if(!parsed.success)return NextResponse.json({error:fallback},{status:400});
  const key=process.env.OPENAI_API_KEY,url=process.env.SUPABASE_URL,dbKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!key||!url||!dbKey)return NextResponse.json({error:fallback},{status:503});
  // Reserve a conservative fixed amount before each call. Reservations are never refunded.
  const db=createClient(url,dbKey);
  const {data:reserved,error}=await db.rpc("reserve_intake_budget");
  if(error||!reserved)return NextResponse.json({error:fallback},{status:429});
  const client=new OpenAI({apiKey:key,timeout:15000,maxRetries:0});
  const response=await client.chat.completions.create({
   model:"gpt-5.4-mini",max_completion_tokens:1200,
   messages:[{role:"system",content:systemPrompt},{role:"user",content:parsed.data.description}],
   response_format:{type:"json_schema",json_schema:{name:"workloads",strict:true,schema:intakeJsonSchema}}
  });
  const result=extractedSchema.safeParse(JSON.parse(response.choices[0]?.message.content??"null"));
  if(!result.success)return NextResponse.json({error:fallback},{status:502});
  return NextResponse.json(result.data);
 }catch{return NextResponse.json({error:fallback},{status:502});}
}
