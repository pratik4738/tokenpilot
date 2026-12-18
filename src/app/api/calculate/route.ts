import {NextResponse} from "next/server";
import {requestSchema} from "../../../lib/reports";
import {calculateReport} from "../../../lib/cost-engine";
export async function POST(req:Request){
 try{const p=requestSchema.safeParse(await req.json());if(!p.success)return NextResponse.json({error:"Invalid workloads"},{status:400});
 return NextResponse.json(calculateReport(p.data.workloads,p.data.committed));}
 catch{return NextResponse.json({error:"Invalid request"},{status:400});}
}
