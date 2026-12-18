# Pricing sources

Checked 2026-12-18. USD per million tokens. Prices are standard API list prices where shown. Confirm current prices before relying on an estimate.

| Provider | Model | Input | Output | Cache write | Cache read | Batch |
|---|---|---:|---:|---:|---:|---|
| Anthropic | claude-opus-4-5-20251101 | 5 | 25 | 6.25 | 0.50 | 50% |
| Anthropic | claude-sonnet-4-5-20250929 | 3 | 15 | 3.75 | 0.30 | 50% |
| Anthropic | claude-haiku-4-5-20251001 | 1 | 5 | 1.25 | 0.10 | 50% |
| Mistral | mistral-small-2603 | 0.15 | 0.60 | Unknown | 0.015 | Unknown |
| Groq | openai/gpt-oss-120b | 0.33 | 0.71 | Unknown | Unknown | Unknown |
| OpenAI | gpt-6.3-astra | 8 | 40 | 10 | 0.40 | 50% |
| OpenAI | gpt-5.4-mini | 0.75 | 4.50 | Unknown | 0.075 | 50% |
| Google | gemini-2.5-flash-lite | 0.10 | 0.40 | See storage | 0.01 | 50% |
| DeepSeek | deepseek-flash | 0.30 | 1.20 | Unknown | 0.006 | Unknown |
| DeepSeek | deepseek-v4-pro | 1.32 | 3.96 | Unknown | 0.044 | Unknown |

Sources: [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [Mistral](https://docs.mistral.ai/inference/pricing), [Groq](https://console.groq.com/docs/models).

Additional sources checked 2026-12-18 [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra), [GPT-5.4 mini](https://developers.openai.com/api/docs/models/gpt-5.4-mini), [Gemini](https://ai.google.dev/gemini-api/docs/pricing), [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/).

OpenAI Astra uses short-context standard pricing. DeepSeek figures use peak rates. Gemini cache storage is separately billed. These restrictions are not fully modeled in the calculator.

Anthropic writes shown use the five-minute tier. One-hour writes cost more. The engine estimates steady-state reads and excludes initial write costs. Cache minimums, storage charges and prompt eligibility must be checked separately. Additional prices and providers remain to be verified.

