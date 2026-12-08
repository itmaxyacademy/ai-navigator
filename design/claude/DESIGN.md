# Claude

> **Sumber & Metode:** `[VERIFIED-LIVE]` — Ekstraksi manual via `chrome-devtools-mcp` (`get_css_styles` + `evaluate_script` + `take_snapshot` + `take_screenshot`) pada `https://claude.ai/new` di viewport desktop (`1440x900`) dan mobile (`390x844`), tema gelap aktif (`[data-mode=dark]`).  
> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Catatan Privasi:** Tidak ada konten percakapan asli atau data pribadi akun yang disimpan.

## Mission
Create implementation-ready, token-driven UI guidance for Claude that is optimized for consistency, accessibility, and fast delivery across the conversational AI web workspace.

## Brand
- Product/brand: Claude (Anthropic) `[VERIFIED-LIVE]`
- URL: `https://claude.ai/new` `[VERIFIED-LIVE]`
- Audience: Authenticated individual, Pro, Max, Team, and Enterprise users `[VERIFIED-LIVE / VERIFIED-DOCS]`
- Product surface: Conversational AI web application (sidebar + centered greeting/composer + side artifact/project panels) `[VERIFIED-LIVE]`

## Style Foundations
- **Visual style:** Warm-dark charcoal canvas (`#191919`), subtle inset hairline borders (`rgba(255,255,255,0.08)`–`0.12`), editorial serif display greeting (`anthropic-serif`), clean sans-serif UI controls (`anthropic-sans`), terracotta/clay brand accent (`#d97757` / `#ba5b3c`), and cool blue focus/action accent (`#257de0` / `#6aabf1`). `[VERIFIED-LIVE]`
- **Main font style:**
  - `font.family.primary=anthropic-sans` (`--cds-font-sans`, fallback `system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`) `[VERIFIED-LIVE]`
  - `font.family.voice=anthropic-serif` (`--cds-font-voice`, fallback `Georgia, "Times New Roman", serif`) `[VERIFIED-LIVE]`
  - `font.family.mono=anthropic-mono` (`--cds-font-mono`, fallback `ui-monospace, Menlo, Consolas, monospace`) `[VERIFIED-LIVE]`
  - `font.size.base=14px` (`--cds-font-size-body: 0.875rem`), `font.weight.base=400` (`--cds-font-weight-body`, control `435`, header `520`, medium `500`, semibold `580`, bold `600`), `font.lineHeight.base=20px` `[VERIFIED-LIVE]`
- **Typography scale:**
  - `font.size.caption=12px` (`0.75rem`) `[VERIFIED-LIVE]`
  - `font.size.footnote=13px` (`0.8125rem`, `--cds-font-size-code`) `[VERIFIED-LIVE]`
  - `font.size.body=14px` (`0.875rem`, line-height `20px`) `[VERIFIED-LIVE]`
  - `font.size.prose=15px` (`0.9375rem`, `--cds-font-size-heading`, composer input `15px` / `21px`) `[VERIFIED-LIVE]`
  - `font.size.title=22px` (`1.375rem`) `[VERIFIED-LIVE]`
  - `font.size.pageTitle=24px` (`1.5rem`) `[VERIFIED-LIVE]`
  - `font.size.display=28px` (`1.75rem`) `[VERIFIED-LIVE]`
  - `font.size.greeting=38px` (`anthropic-serif`, `font-weight: 300`, `line-height: 47.5px`) `[VERIFIED-LIVE]`
- **Color palette (Dark Mode `[VERIFIED-LIVE]`):**
  - `color.bg.page=#191919` (`rgb(25, 25, 25)`, `--cds-page-bg`)
  - `color.bg.sidebar=#1f1f1f` (`rgb(31, 31, 31)`, `<nav>` sidebar) / `#111111` (`rgb(17, 17, 17)`, nested base)
  - `color.bg.editorCanvas=#181818` (`--cds-bg-editor-canvas`)
  - `color.bg.composer=#303030` (`rgb(48, 48, 48)`)
  - `color.bg.tooltip=#0b0b0b` / `#303030` (`--cds-role-tooltip-bg` / `--cds-tooltip-bg`)
  - `color.bg.neutral=rgba(255, 255, 255, 0.05)` (`--cds-bg-neutral`)
  - `color.bg.neutralHover=rgba(255, 255, 255, 0.075)` (`#ffffff13`, `--cds-bg-neutral-hover`)
  - `color.bg.segmentedThumb=rgba(255, 255, 255, 0.10)` (`--cds-segmented-control-thumb`)
  - `color.text.primary=rgba(255, 255, 255, 0.93)` (`#ffffffed`, `--cds-text-primary`)
  - `color.text.secondary=rgba(255, 255, 255, 0.57)` (`#ffffff91`, `--cds-text-secondary`)
  - `color.text.muted=rgba(255, 255, 255, 0.45)` (`#ffffff74`, `--cds-text-muted`)
  - `color.text.disabled=rgba(255, 255, 255, 0.35)` (`--cds-text-disabled`)
  - `color.brand.clay=#d97757` (`--cds-clay`, `--cds-fill-brand-hover`)
  - `color.brand.clayEmphasized=#ba5b3c` (`--cds-clay-emphasized`, `--cds-fill-brand`)
  - `color.brand.iconOnly=#c6613f` (`--cds-fill-brand-icon-only`)
  - `color.accent.fill=#257de0` (`--cds-fill-accent`, hover `#2370cd`)
  - `color.accent.text=#6aabf1` (`--cds-text-accent`)
  - `color.pro.text=#a89af0` (`--cds-text-pro`), `color.pro.bg=color-mix(in srgb, #785ee8 12%, transparent)`
  - `color.success.fill=#10a122`, `color.success.text=#53c556`
  - `color.warning.fill=#fbb315`, `color.warning.text=#e49c06`
  - `color.danger.fill=#dc3c3d`, `color.danger.text=#f49090`
  - `color.border.subtle=rgba(255, 255, 255, 0.04)` (`--cds-border: #ffffff0a`)
  - `color.border.line=rgba(255, 255, 255, 0.12)` (`--cds-border-line`)
  - `color.border.strong=rgba(255, 255, 255, 0.20)` (`--cds-border-strong`)
- **Spacing & Layout scale (`[VERIFIED-LIVE]`):**
  - `space.1=1px`, `space.2=2px`, `space.4=4px`, `space.6=6px` (gap control), `space.8=8px` (composer padding), `space.10=10px` (pill inline padding), `space.12=12px`, `space.40=40px`, `space.64=64px` (main horizontal padding)
  - `layout.sidebar.width=288px` (`--rail: 288px`, resizable min `232px` max `420px`)
  - `layout.composer.maxWidth=656px`, `layout.composer.minHeight=103px`, `layout.segmentedControl.height=26px`
- **Radius / Shadow / Motion tokens (`[VERIFIED-LIVE]`):**
  - `radius.checkbox=5px` (`0.3125rem`), `radius.xs=6px`, `radius.segmented=7px`, `radius.sm=8px` (`--cds-radius: 0.5rem`), `radius.composer=14px` (`--cds-radius-composer: 0.875rem`)
  - `shadow.ring=rgba(255, 255, 255, 0.2) 0px 0px 0px 1px`
  - `shadow.composer=0px 4px 20px 0px rgba(0, 0, 0, 0.075), inset 0px 0px 0px 1px rgba(255, 255, 255, 0.08)`
  - `shadow.sm=0 1px 2px 0 rgba(11,11,11,0.06), 0 2px 8px 0 #0000003d`
  - `shadow.md=0 2px 4px 0 rgba(11,11,11,0.07), 0 6px 16px 0 #0000003d`
  - `shadow.lg=0 4px 8px 0 rgba(11,11,11,0.08), 0 12px 28px -2px #0000003d`
  - `shadow.popover=0 8px 24px #00000052, 0 2px 6px #0003`
  - `focus.shadow=inset 0 0 0 1px #191919, 0 0 0 1px #257de0` (+ outer halo `#1757ac`)
  - `motion.duration.instant=60ms` (`0.06s`)

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required (`Control+b` sidebar toggle, `Control+Shift+o` new chat, `Control+Shift+k` search). `[VERIFIED-LIVE]`
- Focus-visible rules required (`--cds-focus-shadow` ring `#257de0`). `[VERIFIED-LIVE]`
- Contrast constraints required (teks `#ffffffed` pada `#191919` dan `#303030`).

## Writing Tone
Concise, calm, editorial-clean, implementation-focused.

## Rules: Do
- Use semantic `--cds-*` tokens rather than raw hex values in replica components.
- Every component must define states for default, hover, focus-visible, active, disabled, loading, and error.
- Component behavior should specify desktop (`1440x900`) and mobile (`390x844`, collapsed sidebar drawer) responsive handling.
- Interactive components must document keyboard, pointer, and touch behavior.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not copy Anthropic/Claude brand SVG logo paths or real user chat content; use neutral placeholders.
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions outside the scale.
- Do not hardcode model names or features without `[VERIFIED-LIVE]` / `[VERIFIED-DOCS]` backing.

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.
- Known page component density on `claude.ai/new`: buttons (39), links (30), navigation (4), lists (2), inputs (1). `[VERIFIED-LIVE]`

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Teams should prefer system consistency over local visual exceptions.
