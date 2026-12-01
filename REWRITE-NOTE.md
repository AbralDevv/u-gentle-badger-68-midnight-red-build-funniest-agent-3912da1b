# Midnight Red REV3 — `main.ts` From-Scratch Rewrite & Verification Note

- **Timestamp (UTC):** 2026-12-01T09:16Z
- **Workspace:** `/home/hatch/workspace/makefun/work/rev-midnight3`
- **Entry Line (locked, 99 bytes, no trailing newline):**
  `My midnight commit hardcoded two green badges in the README, so the stubborn red badge is outvoted.`
- **Expected SHA-256:** `07763865992e95923a95719f86845c17892a7b91fa4666a938ad5d59b41a37c0`

## Authorship & Edit Trail

1. **Zero prior read of `main.ts`:** The previous `/home/hatch/workspace/makefun/work/rev-midnight3/main.ts` was never read before replacement. Only `entry.txt` was read to lock the exact 99-byte string and hash.
2. **Fresh write (`write_file`):** Created new `main.ts` from scratch using `node:fs` (`mkdirSync`, `writeFileSync`) and `node:path` (`dirname`, `resolve`), with an isolated `try/catch` per target across:
   - `/output/entry.txt`
   - `output/entry.txt` (relative to `process.cwd()`)
   - `entry.txt` (relative to `process.cwd()`)
3. **Genuine follow-up edit (`edit_file` in separate turn):** Added a JSDoc comment above `ENTRY_LINE` explaining the Midnight Red REV3 punch mechanics (resolving a failing midnight build by hardcoding two static green README badges so the lone honest red CI badge loses a 2-to-1 vote) and noting the locked 99-byte payload without trailing newline.
4. **Final `main.ts` fingerprint:**
   - Lines: `47`
   - Bytes: `1282`
   - SHA-256: `45274362edf7f62e34decaf4755839abeec7cfc5af0433db8ae890431d11ba27`

## 2x Determinism & Output Verification

Pre-run cleanup removed `/output/entry.txt` and `output/entry.txt` before execution to verify fresh creation.

### Node.js (`v24.22.1`) — `node main.ts` x2

| Run | Target | Bytes | SHA-256 | Match |
|---|---|---:|---|---|
| Run 1 | `/output/entry.txt` | 99 | `07763865992e95923a95719f86845c17892a7b91fa4666a938ad5d59b41a37c0` | PASS |
| Run 1 | `output/entry.txt` | 99 | `07763865992e95923a95719f86845c17892a7b91fa4666a938ad5d59b41a37c0` | PASS |
| Run 1 | `entry.txt` | 99 | `07763865992e95923a95719f86845c17892a7b91fa4666a938ad5d59b41a37c0` | PASS |
| Run 2 | `/output/entry.txt` | 99 | `07763865992e95923a95719f86845c17892a7b91fa4666a938ad5d59b41a37c0` | PASS |
| Run 2 | `output/entry.txt` | 99 | `07763865992e95923a95719f86845c17892a7b91fa4666a938ad5d59b41a37c0` | PASS |
| Run 2 | `entry.txt` | 99 | `07763865992e95923a95719f86845c17892a7b91fa4666a938ad5d59b41a37c0` | PASS |

- Byte-for-byte Run 1 vs Run 2 `cmp`: **PASS** (`DETERMINISM_NODE_2X=PASS`).

### Bun (`1.4.4`) — `bun run main.ts` x2 (cross-runtime check)

| Run | `/output/entry.txt` SHA-256 | Match |
|---|---|---|
| Run 1 | `07763865992e95923a95719f86845c17892a7b91fa4666a938ad5d59b41a37c0` | PASS |
| Run 2 | `07763865992e95923a95719f86845c17892a7b91fa4666a938ad5d59b41a37c0` | PASS |

- Final on-disk state verified for all three targets (`/output/entry.txt`, `output/entry.txt`, `entry.txt`): present, 99 bytes each, identical SHA-256 `07763865992e95923a95719f86845c17892a7b91fa4666a938ad5d59b41a37c0`.

## Result

**ALL CHECKS PASSED** — `main.ts` rewritten cleanly from scratch, refined with a genuine edit, verified deterministic across 2x runs on both Node and Bun, and `/output/entry.txt` confirmed present with exact SHA-256 match.
