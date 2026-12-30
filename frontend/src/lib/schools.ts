import type { School } from '@/data/types';

/** The part of an email after the @, or null while it is not a full address. */
export function emailDomain(text: string): string | null {
  const match = text.trim().toLowerCase().match(/^[^\s@]+@([a-z0-9-]+(?:\.[a-z0-9-]+)+)$/);
  return match ? match[1] : null;
}

/** Matches subdomains too, so johndo@my.ccri.edu belongs to ccri.edu. */
export function schoolForEmail(email: string, schools: School[]): School | null {
  const domain = emailDomain(email);
  if (!domain) return null;
  return schools.find((s) => domain === s.emailDomain || domain.endsWith(`.${s.emailDomain}`)) ?? null;
}

/** Finds colleges by name, short name or student email. */
export function findSchools(text: string, schools: School[]): School[] {
  const query = text.trim().toLowerCase();
  if (query === '') return schools;
  if (query.includes('@')) {
    const school = schoolForEmail(query, schools);
    return school ? [school] : [];
  }
  const words = query.split(/\s+/);
  return schools.filter((s) => {
    const haystack = `${s.name} ${s.shortName} ${s.emailDomain}`.toLowerCase();
    return words.every((w) => haystack.includes(w));
  });
}
