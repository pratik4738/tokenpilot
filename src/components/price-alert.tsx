"use client";
import {useState} from "react";
export default function PriceAlert({id}:{id:string}){
 const [status,setStatus]=useState("");
 return <form className="panel" onSubmit={async e=>{e.preventDefault();const email=new FormData(e.currentTarget).get("email");try{const r=await fetch("/api/price-alerts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,reportId:id})});if(!r.ok)throw Error();setStatus("Subscription saved. Automated notifications are not yet active.");}catch{setStatus("Could not save subscription.");}}}>
 <h2>Notify me when prices drop for my stack</h2><label htmlFor="alert-email">Email</label><input id="alert-email" name="email" type="email" required/><p><button>Save price alert preference</button></p><p role="status">{status}</p></form>
}
