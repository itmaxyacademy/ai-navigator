# Qwen — Alur & Ekosistem (`chat.qwen.ai` + `qwen-code`)

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-LIVE]` (`https://chat.qwen.ai/`) dan `[VERIFIED-DOCS]` (`https://github.com/QwenLM/qwen-code`, `https://huggingface.co/Qwen`)

---

## 1. Alur Web Qwen (`chat.qwen.ai`) `[VERIFIED-LIVE]`
1. Header menampilkan tombol `"Obrolan Baru"`, pemilih `"Select Model"` (`haspopup="listbox"`), serta `"Masuk"` / `"Daftar"` (sesi uji belum login).
2. Area utama menampilkan sapaan `"Ada yang bisa saya bantu?"`, tombol `"Pilih Mode"`, textbox `"Tanya Qwen"`, indikator `"Otomatis"`, dan `"Mode suara"`.
3. **Batasan:** Fitur riwayat tersimpan dan workspace lanjutan Qwen Studio memerlukan akun login (`Masuk` / `Daftar`).

## 2. Alur CLI & Open-Weight (`[VERIFIED-DOCS]`)
1. **Qwen Code (`github.com/QwenLM/qwen-code`):** Agen coding terminal open-source (`@qwen-code/qwen-code`) yang mendukung subagen, auto-memory, integrasi MCP, serta mode daemon dengan web shell & API HTTP/SSE.
2. **Model Open-Weight (`huggingface.co/Qwen`):** Bobot model seri Qwen / Qwen-Coder dapat diunduh untuk self-hosting (vLLM, Ollama, llama.cpp) atau infrastruktur privat.
