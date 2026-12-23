import leafIcon from '@/assets/icons/leaf-navy.svg';
import globalIcon from '@/assets/icons/value-global.svg';
import integrityIcon from '@/assets/icons/value-integrity.svg';
import partnershipIcon from '@/assets/icons/value-partnership.svg';
import containerPort from '@/assets/images/container-port.jpg';
import laboratory from '@/assets/images/laboratory.jpg';
import processingUnit from '@/assets/images/processing-unit.jpg';

export const statements = [
  {
    eyebrow: 'Vision',
    title: 'Our Vision',
    text: "To be India's most trusted and recognised agricultural exporter, setting the global benchmark for quality, reliability and ethical trade.",
  },
  {
    eyebrow: 'Mission',
    title: 'Our Mission',
    text: 'To deliver consistently superior agricultural commodities to global buyers while empowering Indian farming communities through fair and transparent trade practices.',
  },
];

export const values = [
  {
    icon: integrityIcon,
    title: 'Integrity',
    text: 'We operate with absolute transparency in quality, pricing and documentation.',
  },
  {
    icon: leafIcon,
    title: 'Sustainability',
    text: 'Responsible sourcing that supports farmers and preserves natural ecosystems.',
  },
  {
    icon: globalIcon,
    title: 'Global Mindset',
    text: 'World-class processes built to the highest international trade standards.',
  },
  {
    icon: partnershipIcon,
    title: 'Partnership',
    text: 'Long-term relationships with buyers, farmers and logistics partners alike.',
  },
];

export const timeline = [
  { year: '2018', text: 'Company founded in Rajkot, Gujarat' },
  { year: '2019', text: 'First export shipment to Middle East' },
  { year: '2020', text: 'Obtained IEC and APEDA registration' },
  { year: '2021', text: 'Expanded to European markets' },
  { year: '2022', text: 'ISO 22000 and HACCP certification' },
  { year: '2023', text: 'US FDA registration & 30+ countries reached' },
  { year: '2024', text: '500+ cumulative shipments milestone' },
  { year: '2025', text: '40+ countries, portfolio expansion' },
];

export const facilities = [
  {
    image: containerPort,
    title: 'Warehouse',
    figure: '5,000 MT',
    text: 'State-of-the-art temperature-controlled storage facility',
  },
  {
    image: processingUnit,
    title: 'Processing Unit',
    figure: '50 MT/day',
    text: 'Modern cleaning, sorting and grading equipment',
  },
  {
    image: laboratory,
    title: 'Laboratory',
    figure: '24h TAT',
    text: 'In-house quality testing with accredited third-party audits',
  },
];
