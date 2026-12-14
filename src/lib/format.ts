/** Remplace les marqueurs {clé} d'un gabarit par les valeurs données. */
export function fmt(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
}
