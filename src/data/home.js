import documentIcon from '@/assets/icons/document-navy.svg';
import flaskIcon from '@/assets/icons/flask-navy.svg';
import leafIcon from '@/assets/icons/leaf-navy.svg';
import cleaningIcon from '@/assets/icons/process-cleaning.svg';
import loadingIcon from '@/assets/icons/process-loading.svg';
import packagingIcon from '@/assets/icons/process-packaging.svg';
import shippingIcon from '@/assets/icons/process-shipping.svg';
import sortingIcon from '@/assets/icons/process-sorting.svg';
import sourcingIcon from '@/assets/icons/process-sourcing.svg';
import testingIcon from '@/assets/icons/process-testing.svg';
import continentsIcon from '@/assets/icons/reach-continents.svg';
import countriesIcon from '@/assets/icons/reach-countries.svg';
import shipmentsIcon from '@/assets/icons/reach-shipments.svg';
import truckIcon from '@/assets/icons/truck-navy.svg';
import containerPort from '@/assets/images/container-port.jpg';
import farmWorkers from '@/assets/images/farm-workers.jpg';
import laboratory from '@/assets/images/laboratory.jpg';

export const heroStats = [
  { value: '40+', label: 'Countries Served' },
  { value: '99.9%', label: 'Quality Tested' },
  { value: '500+', label: 'Export Shipments' },
  { value: '24h', label: 'Response Time' },
];

export const advantages = [
  {
    icon: leafIcon,
    title: 'Direct Farm Sourcing',
    text: 'We source directly from premium sesame farms in Rajasthan and Gujarat, ensuring traceability from seed to shipment.',
    tag: '100% Direct',
  },
  {
    icon: flaskIcon,
    title: 'Quality Assurance',
    text: 'Every lot undergoes in-house and third-party laboratory testing for purity, moisture, aflatoxin and contaminants.',
    tag: '99.9% Purity',
  },
  {
    icon: truckIcon,
    title: 'Global Logistics',
    text: 'End-to-end logistics management including container stuffing, freight forwarding, and port handling across all major ports.',
    tag: '40+ Countries',
  },
  {
    icon: documentIcon,
    title: 'Transparent Documentation',
    text: 'Complete documentation support — phytosanitary, COA, invoice, packing list, and all regulatory documents as required.',
    tag: 'Zero Rejection',
  },
];

export const processSteps = [
  {
    icon: sourcingIcon,
    title: 'Farm Sourcing',
    text: 'Direct sourcing from verified farms in premium sesame-growing regions.',
  },
  {
    icon: cleaningIcon,
    title: 'Cleaning',
    text: 'Industrial cleaning to remove impurities, dust, and foreign matter.',
  },
  {
    icon: sortingIcon,
    title: 'Sorting',
    text: 'Optical and gravity sorting for uniform size and colour grading.',
  },
  {
    icon: testingIcon,
    title: 'Lab Testing',
    text: 'Comprehensive testing: purity, moisture, aflatoxin, heavy metals.',
  },
  {
    icon: packagingIcon,
    title: 'Packaging',
    text: 'Food-grade PP bags or custom packaging as per buyer specification.',
  },
  {
    icon: loadingIcon,
    title: 'Container Loading',
    text: 'Hygienic, temperature-monitored container stuffing and sealing.',
  },
  {
    icon: shippingIcon,
    title: 'Global Shipping',
    text: 'Door-to-port or CIF delivery via major Indian ports to worldwide destinations.',
  },
];

export const reachStats = [
  { icon: countriesIcon, value: '40+', label: 'Countries' },
  { icon: continentsIcon, value: '6', label: 'Continents' },
  { icon: shipmentsIcon, value: '500+', label: 'Shipments' },
];

/*
 * The design only contains Michael T.'s quote. Add the real `quote` and `role`
 * for the other two buyers here; until then their panel says it is on the way.
 */
export const testimonials = [
  {
    name: 'Michael T.',
    company: 'European Food Distribution Co.',
    country: 'Germany',
    role: 'Import Manager',
    quote:
      'Rudra Vision consistently delivers sesame seeds with exceptional purity. Their documentation is always complete and on time — a benchmark for Indian exporters.',
  },
  { name: 'Yuki S.', company: 'Asian Food Brands Ltd.', country: 'Japan', role: '', quote: '' },
  { name: 'Priya N.', company: 'Gourmet Retail Chain', country: 'UAE', role: '', quote: '' },
];

/* Add an `href` to an article to make its card open it. */
export const insights = [
  {
    image: farmWorkers,
    tag: 'Market Trends',
    date: 'July 2025',
    title: 'Global Sesame Market to Reach $12.5B by 2027',
    readTime: '4 min read',
    href: '',
  },
  {
    image: containerPort,
    tag: 'Export News',
    date: 'June 2025',
    title: 'India Remains Top Sesame Exporter for the Seventh Consecutive Year',
    readTime: '3 min read',
    href: '',
  },
  {
    image: laboratory,
    tag: 'Industry',
    date: 'May 2025',
    title: 'New FSSAI Guidelines for Export Packaging: What Importers Should Know',
    readTime: '5 min read',
    href: '',
  },
];
