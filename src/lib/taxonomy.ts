// Shared enums. Safe to import from client-side islands (no astro:content dependency).
export const industries = [
  'Medical Devices',
  'Pharma',
  'Biotech',
  'Diagnostics',
  'Consulting',
  'Research',
  'Digital Health',
  'Hospital & Health System',
  'Education',
  'Recruiting',
  'Other',
] as const;
export const sizes = ['Startup', 'Mid-size', 'Enterprise'] as const;
export const positionTypes = ['Internship', 'Full-time', 'Co-op', 'Research'] as const;
export const positionStatuses = ['Open now', 'Opening soon', 'Future'] as const;
