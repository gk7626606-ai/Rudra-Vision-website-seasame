import cumin from '@/assets/images/cumin.jpg';
import fieldHarvest from '@/assets/images/field-harvest.jpg';
import groundnuts from '@/assets/images/groundnuts.jpg';
import mustard from '@/assets/images/mustard.jpg';
import sesameHulled from '@/assets/images/sesame-hulled-white.jpg';
import sesameNatural from '@/assets/images/sesame-natural-white.jpg';

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'sesame', label: 'Sesame' },
  { id: 'spices', label: 'Spices' },
  { id: 'oil-seeds', label: 'Oil Seeds' },
];

/* Products page */
export const products = [
  {
    id: 'natural-white-sesame',
    name: 'Natural White Sesame',
    category: 'sesame',
    image: sesameNatural,
    available: true,
    specs: { Origin: 'Rajasthan', Purity: '99.95%', Moisture: '≤5%', Packing: '25 / 50 kg PP bags' },
    uses: ['Food Processing', 'Oil Extraction', 'Bakery', 'Confectionery'],
  },
  {
    id: 'hulled-white-sesame',
    name: 'Hulled White Sesame',
    category: 'sesame',
    image: sesameHulled,
    available: true,
    specs: { Origin: 'Gujarat', Purity: '99.90%', Moisture: '≤5%', Packing: '25 / 50 kg PP bags' },
    uses: ['Tahini', 'Sushi', 'Bakery', 'Snacks'],
  },
  {
    id: 'black-sesame-seeds',
    name: 'Black Sesame Seeds',
    category: 'sesame',
    image: fieldHarvest,
    available: true,
    specs: { Origin: 'M.P.', Purity: '99.50%', Moisture: '≤6%', Packing: '25 / 50 kg PP bags' },
    uses: ['Asian Cuisine', 'Health Foods', 'Confectionery'],
  },
  { id: 'cumin-seeds', name: 'Cumin Seeds', category: 'spices', image: cumin, available: false },
  { id: 'groundnuts', name: 'Groundnuts', category: 'oil-seeds', image: groundnuts, available: false },
  { id: 'mustard-seeds', name: 'Mustard Seeds', category: 'oil-seeds', image: mustard, available: false },
];

/* "Product Portfolio" on the landing page, whose names and figures differ slightly in the design. */
export const portfolio = [
  {
    name: 'Natural White Sesame',
    image: sesameNatural,
    status: 'Available Now',
    origin: 'Rajasthan, India',
    purity: '99.95%',
    to: '/products#natural-white-sesame',
  },
  {
    name: 'Hulled White Sesame',
    image: sesameHulled,
    status: 'Available Now',
    origin: 'Gujarat, India',
    purity: '99.9%',
    to: '/products#hulled-white-sesame',
  },
  {
    name: 'Black Sesame Seeds',
    image: fieldHarvest,
    status: 'Available Now',
    origin: 'Madhya Pradesh, India',
    purity: '99.9%',
    to: '/products#black-sesame-seeds',
  },
  { name: 'Cumin Seeds', image: cumin, status: 'Coming Soon', origin: 'Gujarat, India' },
  { name: 'Peanuts', image: groundnuts, origin: 'Gujarat, India' },
  { name: 'Oil Seeds', image: mustard, origin: 'India' },
];
