import buyersIcon from '@/assets/icons/stat-buyers.svg';
import globeIcon from '@/assets/icons/stat-globe.svg';
import shipmentsIcon from '@/assets/icons/stat-shipments.svg';

export const marketStats = [
  { icon: globeIcon, value: '40+', label: 'Countries' },
  { icon: globeIcon, value: '6', label: 'Continents' },
  { icon: shipmentsIcon, value: '500+', label: 'Shipments' },
  { icon: buyersIcon, value: '80+', label: 'Active Buyers' },
];

export const regions = [
  { name: 'North America', countries: 2 },
  { name: 'Europe', countries: 5 },
  { name: 'Middle East', countries: 4 },
  { name: 'East Asia', countries: 3 },
  { name: 'Southeast Asia', countries: 4 },
  { name: 'Oceania', countries: 2 },
  { name: 'Africa', countries: 3 },
];

export const markets = [
  { country: 'USA', region: 'North America', products: 'Hulled White Sesame, Natural Sesame' },
  { country: 'Canada', region: 'North America', products: 'Natural White Sesame' },
  { country: 'Germany', region: 'Europe', products: 'Hulled White Sesame, Black Sesame' },
  { country: 'Netherlands', region: 'Europe', products: 'Natural White Sesame' },
  { country: 'UAE', region: 'Middle East', products: 'Natural & Hulled Sesame' },
  { country: 'Saudi Arabia', region: 'Middle East', products: 'Natural White Sesame' },
  { country: 'Japan', region: 'East Asia', products: 'Hulled White Sesame' },
  { country: 'South Korea', region: 'East Asia', products: 'Black Sesame, Hulled Sesame' },
  { country: 'China', region: 'East Asia', products: 'Natural White Sesame' },
  { country: 'Singapore', region: 'Southeast Asia', products: 'Hulled White Sesame' },
  { country: 'Malaysia', region: 'Southeast Asia', products: 'Natural Sesame, Black Sesame' },
  { country: 'Vietnam', region: 'Southeast Asia', products: 'Natural White Sesame' },
  { country: 'Australia', region: 'Oceania', products: 'Hulled Sesame, Natural Sesame' },
  { country: 'South Africa', region: 'Africa', products: 'Natural White Sesame' },
];
