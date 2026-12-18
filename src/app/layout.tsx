import type { Metadata } from "next";
import Link from "next/link";
import "./style.css";
export const metadata: Metadata = { title: "TokenPilot | LLM Cost Intelligence", description: "Understand and optimize your LLM API expenditure." };
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><header className="nav"><Link className="brand" href="/"><span className="mark">↗</span> TokenPilot</Link><nav><Link href="/#how">How it works</Link><Link href="/analyze" className="button small">Open analyzer ↗</Link></nav></header>{children}<footer><span>TokenPilot · Make Every AI Token Count.</span><span><Link href="/privacy">Privacy</Link>　<Link href="/terms">Terms</Link></span></footer></body></html>
}
