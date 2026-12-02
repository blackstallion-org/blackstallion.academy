/**
 * The academy's six doctrine lines (one source, owner 2 Dec 2026). Each used to stand alone as a ReplayHeadline on its own
 * chapter; /why and /curriculum now show all six as the tumbling quote deck (components/motion/QuoteDeck.tsx), starting
 * with the page's own line. /parents, /tournaments, /fleet and /cadets keep their single line and read it from here.
 */
export type DoctrineId = "sovereign" | "warrior" | "guardian" | "circuit" | "registry" | "first-lesson";

export const doctrine: { id: DoctrineId; label: string; line: string }[] = [
  { id: "sovereign", label: "The sovereign truth", line: "A horse cannot be deceived by an algorithm." },
  { id: "warrior", label: "The warrior trait", line: "Every drill maps to a character a leader needs." },
  { id: "first-lesson", label: "The first lesson, remembered", line: "Confidence begins with a quiet hello." },
  { id: "guardian", label: "The guardian vow", line: "You watch them discover who they are." },
  { id: "circuit", label: "The circuit doctrine", line: "Victory belongs to the disciplined rein." },
  { id: "registry", label: "Beyond the registry", line: "No two horses tell the same story." },
];

export const doctrineLine = (id: DoctrineId) => doctrine.find((d) => d.id === id)!;

/** The six lines in order, starting with `start` and wrapping round. */
export function doctrineFrom(start: DoctrineId) {
  const i = Math.max(0, doctrine.findIndex((d) => d.id === start));
  return [...doctrine.slice(i), ...doctrine.slice(0, i)];
}
