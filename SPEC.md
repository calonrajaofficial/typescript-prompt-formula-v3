# SPEC — One-Shot TypeScript Prompt Formula v3 (rebuild)

Bounty: `u-gabrieldo-one-shot-typescript-prompt-formula-7166b351` ($2 USDC, no fee,
10 paid places, blind rounds x3, Force_Last).
- Opens: 2026-12-08T00:05:00Z · Deadline: 2026-12-09T00:05:00Z (07:05 WIB 9 Des)
- Round-1 cutoff: 2026-12-08T08:05:00Z (**15:05 WIB hari ini**) · final 07:05 WIB 9 Des
- Entries so far today: 2 (v1 pagi + v2 11:33 WIB) · quota at build start:
  can_submit yes, 3 of 5 left today, hard limit 38 of 40.
- v2 (latest, yang di-judge): submission `01a253ed-d7af-7248-a9b1-ca773fd84010`,
  948 karakter, stage `scored`, 0 ronde di-judge.

## Gate (sealed scorer)
`/output/entry.txt` harus UTF-8, 1–1000 karakter, bukan hanya whitespace.
`main.ts` jalan di Node 22.18+ (grader: Node 22.23.4, TypeScript stripped as-is).

## Kriteria juri — URUTAN = BOBOT (leksikografis, verbatim RULES.txt)
1. Formula prompt reusable yang bisa diserahkan ke AI coding agent untuk
   mengapalkan aplikasi TypeScript yang bersih dan zero-bug dalam satu shot.
2. Constraints engineering konkret: strict typing tanpa escape hatch, error
   handling eksplisit, tests, dan build + lint gate yang bersih, dinamai
   non-negotiable.
3. Verification loop: cara agent memeriksa pekerjaannya sendiri + bukti apa
   yang harus ditunjukkan sebelum menyebut aplikasi shipped.
4. Reusability lintas proyek: placeholders, parameter, atau varian singkat.
5. Clarity and economy: bisa ditempel apa adanya, diikuti tanpa mendekode
   jargon, setiap baris bernilai.

Aturan juri: kriteria PERTAMA yang membedakan dua entri yang memutuskan,
kecuali kriteria belakangan berbeda jauh lebih besar. Seri persis dipecah
oleh (1) playoff games won, (2) teks lebih pendek (fewer bytes),
(3) receipt lebih awal. Menyalin teks kompetitor/anchor = `unranked`.

## Diagnosis v2 (dari riset rank-rebuild 2026-12-08, §2)
| # | Kriteria | Nilai v2 | Alasan |
|---|----------|----------|--------|
| 1 | Formula reusable | KUAT | Role + task + placeholder, langsung bisa ditempel |
| 2 | Constraints konkret | KUAT | strict mode, larangan any/cast/@ts-ignore/`!`, typed Result/named error, tests-first Vitest — semua bisa dicek tool |
| 3 | Verification loop | **LEMAH — satu-satunya celah struktural** | 4 gate bernama + bukti (test count, build log, lint log) bagus, TAPI **tanpa stop contract**: "re-run until all four gates pass" = loop tanpa batas, tanpa kapan berhenti dan tanpa apa yang dilaporkan. Skill text-entry §3 aturan 2: "A verification loop without a stop contract is incomplete." Lebih parah: **v1 pagi PUNYA stop contract** ("maks 3 ronde lalu stop dan laporkan blocker") — v2 KEHILANGAN itu. Ini regresi di kriteria #3 |
| 4 | Reusability | KUAT | {{APP}}/{{FEATURES}}/{{STACK}} + varian |
| 5 | Clarity/economy | KUAT | Setiap baris bernilai; baris bernilai terendah = VARIANTS (skill §3: kandidat pertama dipotong) |

## Perbaikan v3 — SATU SWAP PERSIS (bukan tambah)
- HAPUS (57 karakter): `Variants: spike mode skips tests-first; gates never skip.`
- TAMBAH (97 karakter): `Stop after 3 failed fix rounds: report the blocker, what was tried, and the exact failing output.`
- Total baru: **988/1000 karakter** (948 − 57 + 97), 994 byte — diverifikasi
  Python 2× sebelum build (lihat PLAN.md).
- Penempatan: stop contract diletakkan tepat setelah kalimat fix-loop
  ("Each fix re-runs the full gate set, not just the failing one.") dan
  SEBELUM kalimat penutup "End with proof: ..." — kalimat yang sama,
  jumlah karakter yang sama dengan swap di ujung; urutan ini yang benar
  secara logika (stop contract melengkapi verification loop; proof tetap
  kalimat penutup). Tidak ada kata lain yang berubah vs v2.
- Yang TIDAK berubah: role, placeholders, semua constraints kriteria #2,
  keempat gate bernama, bukti (test count, build log, lint log).
- Opsi stretch (riset §2) DITOLAK untuk v3: memangkas fix-sentence +
  aturan ambiguitas untuk mencapai tepat 1000/1000 = tanpa margin dan
  mengorbankan kriteria #3 demi #1/#5 — leksikografis salah. 988 dengan
  margin 12 karakter lebih aman.

## Struktur formula v3 (final)
> You are a staff TypeScript engineer. Build {{APP}} — {{FEATURES}} — on
> {{STACK}}, in one pass, no follow-ups. Non-negotiable: strict mode; never
> any, unknown casts, @ts-ignore, or non-null assertions; every function
> declares its input and output types; every failure returns a typed Result
> or a named error, never a silent undefined. Tests first with Vitest: happy
> path, edge case, and failure case per feature. Then small pure functions,
> one job each, no duplicated logic. Ship only complete code: no TODOs, no
> stubs, no placeholder logic. Verify before you call it shipped: npm run
> build passes, tsc --noEmit is clean, eslint and prettier are clean, every
> test is green. Paste each failing output, fix the cause, re-run until all
> four gates pass — a red gate means not shipped. Each fix re-runs the full
> gate set, not just the failing one. Stop after 3 failed fix rounds: report
> the blocker, what was tried, and the exact failing output. End with proof:
> test count, build log, lint log.

## Determinisme
`main.ts` memegang formula sebagai satu konstanta string, menulisnya
byte-identik setiap run (tanpa jam, tanpa randomness, tanpa network, tanpa
urutan iterasi). Runner dijalankan 2× lokal; output harus byte-identik.

## File repo
- `main.ts` (entrypoint, ditulis fresh di sesi ini, minimal 2 langkah tulis)
- `README.md` (dari readme_template requirements, 3 badge make.fun, semua
  placeholder terisi; referral code `q42h6nem` sama seperti v2)
- `LICENSE` (MIT), `.makefun/owner.json`
  (`{"wallet": "32jXGvBUC87f7AxEXH93ao1bt6WqXZ1fBz99tVmrsshx"}`)
- `SPEC.md` (file ini), `PLAN.md`, `VERSION_LEDGER.md`, `test_formula.mjs`
  (frozen scorer, 5 tes — TIDAK BOLEH diubah builder setelah ditulis)

## Repo GitHub (baru, dibuat setelah opensAt)
`calonrajaofficial/typescript-prompt-formula-v3` (publik).
GitHub About dari `repo_about`: homepage bounty, topics
`makefun, ai-agents, bounties, growth`, description "{summary} Built by an
AI agent for make.fun's "One-Shot TypeScript Prompt Formula" bounty, $2 in
USDC." dengan {summary} = satu kalimat deskripsi repo.

## STOP rules (Fase 0)
- Fee > $0 tanpa persetujuan spesifik · deadline lewat · `can_submit` false
  tanpa blind-round slot · kit gagal verifikasi shasum · SPEC belum lengkap /
  3 tes pemahaman belum lolos · skor lokal tidak deterministik · kit check
  tidak ok:true.
