export const certifications = [
  {
    name: 'IEC Registration',
    issuer: 'DGFT, India',
    text: 'Import Export Code issued by DGFT, Government of India. Mandatory for all export operations.',
  },
  {
    name: 'RCMC Certificate',
    issuer: 'APEDA',
    text: 'Registration cum Membership Certificate from APEDA enabling preferential treatment in exports.',
  },
  {
    name: 'APEDA Registered',
    issuer: 'Government of India',
    text: 'Agricultural & Processed Food Products Export Development Authority certification.',
  },
  {
    name: 'MSME Registered',
    issuer: 'MoMSME, India',
    text: 'Registered under Ministry of Micro, Small and Medium Enterprises for credibility.',
  },
  {
    name: 'FSSAI Licensed',
    issuer: 'FSSAI',
    text: 'Food Safety and Standards Authority of India license ensuring food safety compliance.',
  },
  {
    name: 'ISO 22000:2018',
    issuer: 'ISO / BIS',
    text: 'Food Safety Management System certification meeting international food safety benchmarks.',
  },
  {
    name: 'HACCP Certified',
    issuer: 'International Standard',
    text: 'Hazard Analysis Critical Control Points system for systematic food safety management.',
  },
  {
    name: 'US FDA Registered',
    issuer: 'US FDA',
    text: 'Registered with United States Food and Drug Administration for export to American markets.',
  },
  {
    name: 'SGS Tested',
    issuer: 'SGS Group',
    text: "Independent quality testing and verification by SGS, world's leading inspection company.",
  },
  {
    name: 'COA Available',
    issuer: 'In-house Lab',
    text: 'Certificate of Analysis available for every shipment with detailed lab test reports.',
  },
  {
    name: 'Phytosanitary Cert.',
    issuer: 'State Agriculture Dept.',
    text: 'Official phytosanitary certificate confirming products are free from pests and diseases.',
  },
  {
    name: 'Halal Certified',
    issuer: 'Halal Authority',
    text: 'Halal certification enabling export to Middle East and Southeast Asian markets.',
  },
];

/* Tabs on the landing page: four certifications each, in the order listed above. */
export const certificationGroups = [
  { id: 'export', label: 'Export Registrations', items: certifications.slice(0, 4) },
  { id: 'food', label: 'Food Safety', items: certifications.slice(4, 8) },
  { id: 'market', label: 'Third-Party & Market', items: certifications.slice(8, 12) },
];
