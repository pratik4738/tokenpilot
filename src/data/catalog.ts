export const catalog=[
 {provider:"Anthropic",model:"claude-opus-4-5-20251101",inputPrice:5,outputPrice:25,cacheReadPrice:0.5,cacheWritePrice:6.25,batchDiscount:50},
 {provider:"Anthropic",model:"claude-sonnet-4-5-20250929",inputPrice:3,outputPrice:15,cacheReadPrice:0.3,cacheWritePrice:3.75,batchDiscount:50},
 {provider:"Anthropic",model:"claude-haiku-4-5-20251001",inputPrice:1,outputPrice:5,cacheReadPrice:0.1,cacheWritePrice:1.25,batchDiscount:50}
].map(m=>({...m,source:"https://platform.claude.com/docs/en/about-claude/pricing",verified:"2026-12-18"})).concat([
 {provider:"OpenAI",model:"gpt-6.3-astra",inputPrice:8,outputPrice:40,cacheReadPrice:0.4,cacheWritePrice:10,batchDiscount:50,source:"https://developers.openai.com/api/docs/models/gpt-6.3-astra",verified:"2026-12-18"},
 {provider:"OpenAI",model:"gpt-5.4-mini",inputPrice:0.75,outputPrice:4.5,cacheReadPrice:0.075,cacheWritePrice:0,batchDiscount:50,source:"https://developers.openai.com/api/docs/models/gpt-5.4-mini",verified:"2026-12-18"},
 {provider:"Mistral",model:"mistral-small-2603",inputPrice:0.15,outputPrice:0.6,cacheReadPrice:0.015,cacheWritePrice:0,batchDiscount:0,source:"https://docs.mistral.ai/inference/pricing",verified:"2026-12-18"},
 {provider:"Groq",model:"openai/gpt-oss-120b",inputPrice:0.33,outputPrice:0.71,cacheReadPrice:0,cacheWritePrice:0,batchDiscount:0,source:"https://console.groq.com/docs/models",verified:"2026-12-18"},
 {provider:"Google Gemini",model:"gemini-2.5-flash-lite",inputPrice:0.10,outputPrice:0.40,cacheReadPrice:0.01,cacheWritePrice:0,batchDiscount:50,source:"https://ai.google.dev/gemini-api/docs/pricing",verified:"2026-12-18"},
 {provider:"DeepSeek",model:"deepseek-flash",inputPrice:0.30,outputPrice:1.20,cacheReadPrice:0.006,cacheWritePrice:0,batchDiscount:0,source:"https://api-docs.deepseek.com/quick_start/pricing/",verified:"2026-12-18"},
 {provider:"DeepSeek",model:"deepseek-v4-pro",inputPrice:1.32,outputPrice:3.96,cacheReadPrice:0.044,cacheWritePrice:0,batchDiscount:0,source:"https://api-docs.deepseek.com/quick_start/pricing/",verified:"2026-12-18"}
]);
