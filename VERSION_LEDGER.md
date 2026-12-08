# VERSION_LEDGER — One-Shot TypeScript Prompt Formula

## v3 (build ini, 2026-12-08 ~12:30 WIB — SUBMIT-READY, belum disubmit)
- Repo: `calonrajaofficial/typescript-prompt-formula-v3` (baru, publik)
- Commit lokal: `1f04675` (7 file, 266 insertions) — repo GitHub BELUM
  dibuat: `create_repository` via konektor GitHub MCP gagal 403
  "Resource not accessible by integration" (App tidak berhak membuat repo);
  `gh` tidak login di sesi ini dan SSH GitHub diblokir proxy. PERLU parent:
  buat repo publik itu (UI GitHub / `gh` sesi parent), lalu push — via
  `push_files` MCP bila instalasi App mencakup repo baru, atau via `gh`/git
  sesi parent. Remote SHA diisi setelah push berhasil.
- Formula: **988 karakter / 994 byte** (gate 1–1000) — dihitung Python 2×
- Perubahan vs v2 (SATU swap persis):
  - HAPUS (57 karakter): `Variants: spike mode skips tests-first; gates never skip.`
  - TAMBAH (97 karakter): `Stop after 3 failed fix rounds: report the blocker, what was tried, and the exact failing output.`
  - Stop contract diletakkan setelah kalimat fix-loop, sebelum "End with proof:"
    (kalimat sama, jumlah karakter sama dengan swap di ujung).
- Uji lokal (frozen scorer `test_formula.mjs`): **5/5 PASS**
  (gate_length 988 · stop_contract · variants_removed_and_coverage ·
  determinism 2× byte-identik sha256 51a62ead… · utf8_and_proof)
- `node main.ts` 2×: `wrote /output/entry.txt (988 chars)`, byte-identik.
- Kit: fresh `one-shot-ts-formula-v3-kit/` — kit.json sha 27bd9f2d… == live;
  cli sha de43f392… == kit.json. Node v24.22.1.
- Kit check (fresh kit, 2026-12-08 12:31 WIB, tanpa bundle transcripts):
  **ok:false, failed:[transcripts_present] SAJA**. Yang bisa dinilai
  sekarang semuanya lolos: competition_open pass, snapshot pass,
  license_osi pass, entrypoint pass. Check repo/submission
  (repo_public, repo_owner, repo_created_after_open, commit_in_repo,
  duplicate_snapshot) berstatus "submission" — baru bisa dinilai saat
  submit, wajar. Semua check transcripts skip/fail karena bundle dibuat
  parent. Commit yang dicek: 156c5cc.
- Target submit parent: sebelum round-1 cutoff **15:05 WIB 2026-12-08**.

## v2 (latest yang di-judge, 2026-12-08 11:33 WIB)
- Submission `01a253ed-d7af-7248-a9b1-ca773fd84010`, repo
  `calonrajaofficial/typescript-prompt-formula` (v2 build:
  `one-shot-ts-formula-v2-build`), stage `scored`, 0 ronde di-judge.
- Formula: **948 karakter** — verification loop TANPA stop contract
  (regresi vs v1 pagi yang punya "maks 3 ronde lalu stop").
- Baris Variants ada; stop contract tidak ada.

## v1 (pagi 2026-12-08, 07:30 run)
- Submission `01a25337-1966-717f-b9d1-6c922dfd00f2`, repo
  `calonrajaofficial/typescript-prompt-formula`, formula 980 karakter,
  npm test 5/5, kit check ok:true. PUNYA stop contract
  ("maks 3 ronde lalu stop dan laporkan blocker") — yang hilang di v2.
