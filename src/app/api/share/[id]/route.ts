import {NextResponse} from "next/server";
import {getReport} from "../../../../lib/reports";
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){
 const r=await getReport((await params).id);if(!r)return NextResponse.json({error:"Not found"},{status:404});
 return NextResponse.json(r);
}
