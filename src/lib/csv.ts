/** UTF-8 BOM so Excel opens accented text correctly. */
const BOM = "\uFEFF";

/** Serialises a single CSV cell, escaping quotes/separators/newlines. */
function cell(value: unknown): string {
  if (value === null || value === undefined) return "";
  const str = String(value);
  if (/[";\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Builds a `;`-separated CSV (French Excel default) from a header row and
 * data rows. Returns a string ready to send with a `text/csv` response.
 */
export function toCsv(headers: string[], rows: unknown[][]): string {
  const lines = [headers, ...rows].map((row) => row.map(cell).join(";"));
  return BOM + lines.join("\r\n");
}

/** Wraps CSV content in a downloadable `Response` with the given filename. */
export function csvResponse(filename: string, content: string): Response {
  return new Response(content, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
