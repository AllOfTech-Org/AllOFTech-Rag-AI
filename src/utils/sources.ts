import type { Source } from '../types/chat';

const SOURCE_PATTERN = /\[source:\s*([^\]]+)\]/gi;

export function extractSources(text: string): { cleaned: string; sources: Source[] } {
  const foundNames: string[] = [];
  const cleaned = text.replace(SOURCE_PATTERN, (_, name: string) => {
    foundNames.push(name.trim());
    return '';
  }).trim();

  const unique = [...new Set(foundNames)];
  const sources: Source[] = unique.map((name) => ({ source: name, score: 0 }));

  return { cleaned, sources };
}

export function mergeSourcesWithResponse(
  textSources: Source[],
  responseSources: Source[]
): Source[] {
  if (responseSources.length > 0) return responseSources;
  return textSources;
}

export function formatSourceName(source: string): string {
  return source
    .replace(/\.(txt|pdf|md|docx|json)$/i, '')
    .replace(/[_-]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
