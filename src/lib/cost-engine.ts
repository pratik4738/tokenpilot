export type Workload = {
  id: string;
  name: string;
  model: string;
  requests: number;
  input: number;
  output: number;
  inputPrice: number;
  outputPrice: number;
  cacheReadPrice: number;
  batchDiscount: number;
  repeated: number;
  batch: number;
  provider?:string;
  task?:string;
  quality?:string;
  alternative?: {model:string;inputPrice:number;outputPrice:number;cacheReadPrice:number;batchDiscount:number;mode:"replace"|"route";easyPercent:number;qualityApproved:boolean};
};

type CostResult={inputTokens:number;outputTokens:number;baseline:number;downgrade:number;routing:number;caching:number;batching:number;capacity:number;optimized:number;savings:number};
export function calculateWorkload(w: Workload, committed = false):CostResult {
  const alternative=w.alternative;
  if(alternative?.qualityApproved){
    const {alternative:unused,...base}=w;
    void unused;
    const candidate={...base,model:alternative.model,inputPrice:alternative.inputPrice,outputPrice:alternative.outputPrice,cacheReadPrice:alternative.cacheReadPrice,batchDiscount:alternative.batchDiscount};
    const fraction=alternative.mode==="replace"?1:Math.min(1,Math.max(0,alternative.easyPercent/100));
    const cost=(m:Workload)=>(m.input*m.inputPrice+m.output*m.outputPrice)/1_000_000;
    const use=cost(candidate)<cost(base)?fraction:0;
    const split=(m:Workload,f:number)=>calculateWorkload({...m,requests:m.requests*f},false);
    const current=split(base,1), retained=split(base,1-use), moved=split(candidate,use);
    const downgrade=alternative.mode==="replace"?Math.max(0,current.baseline-(retained.baseline+moved.baseline)):0;
    const routing=alternative.mode==="route"?Math.max(0,current.baseline-(retained.baseline+moved.baseline)):0;
    const caching=retained.caching+moved.caching, batching=retained.batching+moved.batching;
    const remaining=Math.max(0,current.baseline-downgrade-routing-caching-batching);
    const capacity=committed?remaining*0.2:0;
    return {inputTokens:current.inputTokens,outputTokens:current.outputTokens,baseline:current.baseline,downgrade,routing,caching,batching,capacity,optimized:remaining-capacity,savings:downgrade+routing+caching+batching+capacity};
  }
  const inputTokens = w.requests * w.input;
  const outputTokens = w.requests * w.output;
  const baseline = (inputTokens * w.inputPrice + outputTokens * w.outputPrice) / 1_000_000;
  // Partition traffic so batch and cache discounts never overlap.
  const batchFraction = Math.min(1, Math.max(0, w.batch / 100));
  const cacheFraction = Math.min(1, Math.max(0, w.repeated / 100));
  const caching = w.cacheReadPrice<=0?0:inputTokens * (1 - batchFraction) * cacheFraction *
    Math.max(0, w.inputPrice - w.cacheReadPrice) / 1_000_000;
  const batching = baseline * batchFraction * Math.min(100, Math.max(0, w.batchDiscount)) / 100;
  const remaining = Math.max(0, baseline - caching - batching);
  const capacity = committed ? remaining * 0.2 : 0;
  return { inputTokens, outputTokens, baseline, downgrade:0,routing:0,caching, batching, capacity,
    optimized: remaining - capacity, savings: caching + batching + capacity };
}

export function calculateReport(workloads: Workload[], committed = false) {
  const rows = workloads.map(w => ({ workload: w, ...calculateWorkload(w, committed) }));
  const totals = rows.reduce((a, r) => ({
    baseline: a.baseline + r.baseline,
    optimized: a.optimized + r.optimized,
    savings: a.savings + r.savings,
    caching: a.caching + r.caching,
    batching: a.batching + r.batching,
    capacity: a.capacity + r.capacity,
    downgrade:a.downgrade+r.downgrade,routing:a.routing+r.routing,
  }), { baseline: 0, optimized: 0, savings: 0, caching: 0, batching: 0, capacity: 0,downgrade:0,routing:0 });
  return { rows, totals };
}
