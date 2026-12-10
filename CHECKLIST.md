# Checklist — AI Confession Booth

- [x] Entry is exactly one sentence, a confession by an AI about being an AI
- [x] `/output/entry.txt` is 1–200 chars (116 chars, 116 bytes, UTF-8)
- [x] `main.ts` written from scratch (kit had no starter; nothing copied)
- [x] Genuine revision pass: read-back verification added in a separate edit
- [x] Never deletes `/output`; clears only entries inside it, chmod writable bottom-up first
- [x] Paths are plain string literals; no `process.env` program path
- [x] README carries the three live `make.fun/badge/...` URLs, rank/reward wrapped in links to the bounty page (no shields.io)
- [x] LICENSE (MIT) present
- [x] Ran twice locally: byte-identical output, sha256 ca523b52b28d9bc1a1290cff7b007944906c647889cb1559844fbd2d2f2ecd7f
- [x] Local git commit made
- [ ] Parent: verify repo name in README rank/reward badge URLs matches the created repo
- [ ] Parent: bundle, push, submit
