import { SOURCES, type SourceId } from "@/content/sources";
import type { HistorySource } from "@/types/history";

const sourcesById = new Map<string, HistorySource>(SOURCES.map((source) => [source.id, source]));

export function getSourceById(id: string): HistorySource | undefined {
  return sourcesById.get(id);
}

export function getSources(ids: ReadonlyArray<string>): HistorySource[] {
  return ids.flatMap((id) => {
    const source = sourcesById.get(id);
    return source ? [source] : [];
  });
}

export function requireSource(id: string): HistorySource {
  const source = sourcesById.get(id);

  if (!source) {
    throw new Error(`Unknown historical source: ${id}`);
  }

  return source;
}

export function isKnownSourceId(id: string): id is SourceId {
  return sourcesById.has(id);
}

export function formatSourceLine(id: string): string {
  const source = sourcesById.get(id);

  if (!source) {
    return id;
  }

  return `${source.institution} — ${source.title}`;
}
