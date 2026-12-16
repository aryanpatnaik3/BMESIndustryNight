import { getCollection, type CollectionEntry } from 'astro:content';
import { event } from '@/data/event';

export type CompanyEntry = CollectionEntry<'companies'>;

export const tierRank: Record<string, number> = { Platinum: 0, Gold: 1, Silver: 2, Standard: 3 };

/** Companies attending this year's event, sorted alphabetically. */
export async function getCompanies(): Promise<CompanyEntry[]> {
  const all = await getCollection('companies', (c) => c.data.year === event.year);
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name));
}

/** The serializable shape the gallery island receives. */
export type GalleryCompany = {
  slug: string;
  name: string;
  tagline: string;
  industry: string;
  size: string;
  hqLocation: string;
  tier: string;
  table?: number;
  brandColor: string;
  logo?: string;
  logoAlt?: string;
  majors: string[];
  positionTypes: string[];
  openNow: number;
  totalRoles: number;
  /** Lower-cased text the gallery search matches against: names, roles, majors, reps, about. */
  searchText: string;
};

export function toGalleryCompany(c: CompanyEntry): GalleryCompany {
  const d = c.data;
  return {
    slug: c.id,
    name: d.name,
    tagline: d.tagline,
    industry: d.industry,
    size: d.size,
    hqLocation: d.hqLocation,
    tier: d.tier,
    table: d.table,
    brandColor: d.brandColor,
    logo: d.logo,
    logoAlt: d.logoAlt,
    majors: d.majorsSought,
    positionTypes: [...new Set(d.positions.map((p) => p.type))],
    openNow: d.positions.filter((p) => p.status === 'Open now').length,
    totalRoles: d.positions.length,
    searchText: [
      d.name,
      d.tagline,
      d.industry,
      d.hqLocation,
      ...d.majorsSought,
      ...d.positions.flatMap((p) => [p.title, p.type]),
      ...d.representatives.map((r) => r.title),
      c.body ?? '',
    ]
      .join(' ')
      .toLowerCase(),
  };
}
