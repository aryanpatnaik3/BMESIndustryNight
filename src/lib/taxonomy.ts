// Shared enums. Safe to import from client-side islands (no astro:content dependency).
export const industries = [
  'Medical Devices',
  'Pharma',
  'Biotech',
  'Diagnostics',
  'Consulting',
  'Research',
  'Digital Health',
  'Other',
] as const;
export const sizes = ['Startup', 'Mid-size', 'Enterprise'] as const;
export const tierNames = ['Platinum', 'Gold', 'Silver', 'Standard'] as const;
export const positionTypes = ['Internship', 'Full-time', 'Co-op', 'Research'] as const;
export const positionStatuses = ['Open now', 'Opening soon', 'Future'] as const;
