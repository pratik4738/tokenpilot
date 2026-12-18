import {describe,it,expect} from "vitest";
import {calculateWorkload,calculateReport,type Workload} from "../src/lib/cost-engine";
const w:Workload={id:"1",name:"Chat",model:"example",requests:1000,input:2000,output:500,inputPrice:2,outputPrice:8,cacheReadPrice:0.5,repeated:50,batch:40,batchDiscount:50};
describe("cost engine",()=>{
 it("prices input and output tokens separately",()=>{expect(calculateWorkload(w).baseline).toBe(8);});
 it("caches only repeated input outside batch traffic",()=>{expect(calculateWorkload(w).caching).toBeCloseTo(0.9);});
 it("discounts only eligible batch traffic",()=>{expect(calculateWorkload(w).batching).toBeCloseTo(1.6);});
 it("applies capacity discount to remaining spend",()=>{expect(calculateWorkload(w,true).capacity).toBeCloseTo(1.1);});
 it("does not count batch and cache on the same traffic",()=>{const r=calculateWorkload({...w,batch:100},true);expect(r.caching).toBe(0);expect(r.optimized).toBeCloseTo(3.2);});
 it("adds multiple workloads",()=>{expect(calculateReport([w,w]).totals.baseline).toBe(16);});
 it("handles zero traffic",()=>{expect(calculateWorkload({...w,requests:0},true).savings).toBe(0);});
 it("replaces an approved cheaper model before applying discounts",()=>{const r=calculateWorkload({...w,alternative:{model:"small",inputPrice:1,outputPrice:4,cacheReadPrice:0.25,batchDiscount:0,mode:"replace",easyPercent:70,qualityApproved:true}});expect(r.downgrade).toBe(4);expect(r.caching).toBeCloseTo(0.45);expect(r.optimized).toBeCloseTo(3.55);});
 it("routes only the specified share of approved traffic",()=>{const r=calculateWorkload({...w,batch:0,repeated:0,alternative:{model:"small",inputPrice:1,outputPrice:4,cacheReadPrice:0.25,batchDiscount:0,mode:"route",easyPercent:70,qualityApproved:true}});expect(r.routing).toBeCloseTo(2.8);expect(r.optimized).toBeCloseTo(5.2);});
});
