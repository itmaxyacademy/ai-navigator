# OpenRouter — Alur Routing & Model Directory (`openrouter.ai`)

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-LIVE]` (`https://openrouter.ai/models`) dan `[VERIFIED-DOCS]` (`https://openrouter.ai/docs/quickstart`)

---

## 1. Peta Layout & Direktori Model (`[VERIFIED-LIVE]`)
1. **Navigasi Atas:** `"OpenRouter"`, `"Search"`, `"Models"`, `"Rankings"`, `"Ori"`, `"Docs"`, `"Chat"`, `"Pricing"`, `"Talk to sales"`, `"Sign in"`, `"Sign up"`.
2. **Filter Routing & Kepatuhan (Sidebar Kiri):**
   - `"Input modalities"` (`Text`, `Image`, `File`, `Audio`, `Video`)
   - `"Context length"`, `"Prompt pricing"`, `"Output pricing"`, `"Zero data retention"`, `"In-region routing"`, `"Tool calling"`, `"Throughput"`, `"Providers"`, `"Model authors"`.
3. **Katalog Model (`openrouter.ai/models`):**
   - `"Compare"` (`/compare`), `"Discover Models"`, `"Search models..."`, sort (`"Newest"`), `"Pinned"`, toggle `"List view"` | `"Table view"`.
   - Tab modalitas teramati (`2026-12-08`): `"All"`, `"Text 471"`, `"Image 74"`, `"Video 32"`, `"Speech 51"`, `"Decisions 41"`, `"Embeddings 47"`, `"Rerank 13"`.
   - Tiap kartu model memiliki `"Copy to clipboard"` (`provider/model-id`), `"Pin model"`, dan tarif per token/detik.

## 2. Alur API Quickstart (`[VERIFIED-DOCS]`)
1. Gunakan satu skema API terstandar (kompatibel dengan OpenAI SDK) dengan mengarahkan `baseURL` ke endpoint OpenRouter.
2. Pilih model primer dan fallback otomatis (*provider routing*, ZDR, atau *in-region routing*) tanpa menulis kode integrasi terpisah per vendor.
