// Seven-Day Desk-Break Plan — entry program (program/v1).
// Writes a seven-day desk-break plan for office workers to /output/entry.txt.
// One routine per day, five minutes or less, no equipment: stretches, eye
// rest, posture work and a breathing reset, with exact moves, holds/reps
// and a time of day so a beginner can follow it cold. All moves are gentle,
// seated or standing at the desk, with a safety note up front.
import { writeFileSync, mkdirSync } from "node:fs";

// Revised entry: tightened to fit the 1000-char gate — shorter intro, compact
// "x5" counts, breathing spelled out only on Days 1 and 7, eye rest kept on
// Days 2, 4 and 6. Every day still names exact moves, holds/reps and a time.
const ENTRY = `Seven-Day Desk-Break Plan: 5 min a day, no equipment. Move gently; stop if it hurts.

Day 1, 10:30 — Neck & shoulders: neck rolls x5 each way; shrugs, hold 5 sec x5; chin tucks, hold 5 sec x5. Breathe: in 4, out 6, x5.
Day 2, 10:30 — Eyes: gaze 20 ft away 20 sec; blink x10; palms over closed eyes 20 sec; unclench jaw, open wide x5. Breathe x5.
Day 3, 14:30 — Back: seated twist, 15 sec each side; arch and round spine x5; squeeze shoulder blades, hold 5 sec x5. Breathe x5.
Day 4, 10:30 — Wrists: wrist circles x10 each way; spread fingers wide, hold 5 sec x5; shake hands 10 sec. Eyes: 20-sec gaze.
Day 5, 14:30 — Hips & legs: seated march x20; ankle circles x10 each way; stand, calf raises x10. Breathe x5.
Day 6, 10:30 — Posture: sit tall, chin tucked, shoulders back; press palms on desk, hold 5 sec x5; stand, reach up, hold 10 sec. Eyes: 20-sec gaze.
Day 7, 14:30 — Full reset: best move of each day, 30 sec each; then breathe: in 4, out 6, x10. Stand tall, shake out arms and legs.`;

if (ENTRY.length < 1 || ENTRY.length > 1000 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-1000 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
