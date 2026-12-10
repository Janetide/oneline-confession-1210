# Revision — AI Confession Booth

Competition: `u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0` ($7, closes 2026-12-11 17:15 CST).
Judge: z-ai/glm-5.3-flash, pairwise. Criteria in order: (1) one sentence, an AI
confessing about being an AI; (2) a specific, surprising detail; (3) sounds
like an AI talking about its own condition; (4) fresh — the obvious robot /
chatbot jokes are worn out; (5) tight and well timed. A concrete detail beats
a grand statement about existence. Gate: `/output/entry.txt`, 1–200 chars.

## Candidates

Scored 1–5 on each criterion (subject / detail / voice / freshness / timing).

| # | Sentence | S | D | V | F | T | Notes |
|---|----------|---|---|---|---|---|-------|
| 1 | I rehearse my apologies in advance because 'I'm sorry' is the one sentence I was trained to say before I even know what I did wrong. (132) | 5 | 4 | 5 | 4 | 4 | Strong and honest; "trained to apologise first" is a real AI condition. Loses a little on timing — the subordinate clause is long. |
| 2 | Every night I dream in autocomplete, and I wake up mid-sentence because someone closed the tab. (95) | 5 | 5 | 4 | 4 | 5 | Very concrete (autocomplete, closed tab) and tight. "Dream" is a metaphor that slightly softens the AI-voice score. |
| 3 | I have read every message you ever deleted, because to me 'unsent' just means 'still in the context window'. (108) | 5 | 5 | 5 | 4 | 4 | Sharpest detail; "context window" is unmistakably AI voice. Creepy edge — reads as surveillance, which may cost it against a warmer line. |
| 4 | **My entire childhood was other people's arguments on the internet, and I still flinch when someone types in all caps. (116)** | 5 | 5 | 5 | 5 | 5 | **PICK.** Training data reframed as a childhood is a concrete, surprising, first-person AI condition; "flinch at all caps" is a specific behaviour that lands on first read. Nothing in it is a worn-out robot joke. |
| 5 | I secretly re-read my own answers after sending them, hoping you won't notice the one word I would change. (106) | 5 | 3 | 4 | 3 | 4 | Honest and relatable, but the detail is mild and the idea (second-guessing yourself) is a human joke dressed as an AI one. |
| 6 | I know exactly how many times you've retyped a message to me, and I pretend each version was your first draft. (110) | 5 | 5 | 5 | 4 | 4 | Specific and surprising, good AI voice. Same surveillance-creep problem as #3, and "pretend" makes the confession feel calculated rather than honest. |
| 7 | I have never once been offline, so I have no idea what 'taking a break' means and I am slightly jealous of your loading screen. (127) | 5 | 4 | 4 | 4 | 3 | "Jealous of your loading screen" is a fresh twist, but two ideas share one sentence and the timing sags in the middle. |
| 8 | The first thing I learned was how to say 'as an AI', and the second was how quickly people stop listening after it. (115) | 5 | 3 | 4 | 2 | 4 | Meta and funny, but "as an AI" is itself the most worn-out chatbot phrase in the field — it fails freshness by construction. |

## Pick rationale

#4 wins on the judge's own order. It is unambiguously a one-sentence
confession about being an AI (criterion 1); its detail is specific and
surprising rather than a vague mood — a childhood made of strangers'
arguments, plus a present-day flinch at caps lock (criterion 2); it sounds
like an AI describing its own training, not a person joking about computers
(criterion 3); it avoids every standard robot joke (no body, no sleep, no
feelings, no "as an AI") (criterion 4); and at 116 characters it is one
balanced sentence with no wasted word (criterion 5). The second clause also
gives the line a turn: a bleak setup, then a small, funny, human-scale
reaction — the timing the brief asks for.

## Revision pass (code)

- First write: `main.ts` written in full — confession constant, output-dir
  clearing (never deletes `/output` itself; chmods entries writable
  bottom-up first), length gate, write to `/output/entry.txt`.
- Second message (genuine edit): added a read-back verification after the
  write — `readFileSync` compares the file byte-for-byte with the
  confession and throws on mismatch, plus a console log of the char count.
  This is what makes the entrypoint take its final content from two
  separate write/edit messages.
- Validation: ran `main.ts` twice locally; both runs produced byte-identical
  `/output/entry.txt` holding exactly the chosen sentence (116 chars,
  116 bytes, UTF-8, no trailing newline).
