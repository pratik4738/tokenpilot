import {notFound} from "next/navigation";
import {getReport} from "../../../lib/reports";
import ReportView from "../../../components/report-view";
export const dynamic="force-dynamic";
export async function generateMetadata(){return {title:"TokenPilot cost report",twitter:{card:"summary_large_image" as const,title:"TokenPilot cost report"}};}
export default async function Page({params}:{params:Promise<{id:string}>}){const report=await getReport((await params).id);if(!report)notFound();return <ReportView report={report} shared/>;}
