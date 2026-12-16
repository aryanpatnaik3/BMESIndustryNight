import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '@/data/event';

export type CompanyEntry = CollectionEntry<'companies'>;

/**
 * Companies shown in the student gallery, sorted alphabetically: this year's in the live
 * phase, last year's in the launch phase (see `phase` in src/data/event.ts).
 */
export async function getCompanies(year: number = site.galleryYear): Promise<CompanyEntry[]> {
  const all = await getCollection('companies', (c) => c.data.year === year);
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name));
}

/** The serializable shape the gallery island receives. */
export type GalleryCompany = {
  slug: string;
  name: string;
  tagline: string;
  industry: string;
  size?: string;
  hqLocation?: string;
  year: number;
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
    year: d.year,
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
      d.hqLocation ?? '',
      ...d.majorsSought,
      ...d.positions.flatMap((p) => [p.title, p.type]),
      ...d.representatives.map((r) => r.title),
      c.body ?? '',
    ]
      .join(' ')
      .toLowerCase(),
  };
}
