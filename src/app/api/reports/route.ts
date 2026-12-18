import {NextResponse} from "next/server";
import {requestSchema,saveReport} from "../../../lib/reports";
export async function POST(req:Request){
 try{const parsed=requestSchema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Invalid workloads"},{status:400});
 const report=await saveReport(parsed.data);return NextResponse.json({id:report.id},{status:201});}
 catch{return NextResponse.json({error:"Unable to save report"},{status:500});}
}
