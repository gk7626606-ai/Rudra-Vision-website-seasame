import flaskIcon from '@/assets/icons/flask-navy.svg';
import inspectionIcon from '@/assets/icons/qc-inspection.svg';
import packagingIcon from '@/assets/icons/qc-packaging.svg';
import shipmentIcon from '@/assets/icons/qc-shipment.svg';
import sortingIcon from '@/assets/icons/qc-sorting.svg';
import verificationIcon from '@/assets/icons/qc-verification.svg';

export const qualityFigures = [
  { label: 'Purity Grade', value: '99.95%' },
  { label: 'Moisture', value: '≤5%' },
  { label: 'Aflatoxin B1', value: '<2 ppb' },
  { label: 'Rejection Rate', value: '0%' },
];

export const qualitySteps = [
  {
    icon: inspectionIcon,
    title: 'Raw Material Inspection',
    text: 'Every incoming lot is visually inspected and sampled before entry into our processing facility.',
  },
  {
    icon: flaskIcon,
    title: 'Laboratory Analysis',
    text: 'In-house testing for purity, moisture, oil content, aflatoxin B1, heavy metals and pesticide residues.',
  },
  {
    icon: sortingIcon,
    title: 'Optical Sorting',
    text: 'Advanced CCD optical sorters remove discoloured, broken or foreign matter seeds to achieve export-grade purity.',
  },
  {
    icon: packagingIcon,
    title: 'Packaging QC',
    text: 'Each packed bag is weighed, sealed and labelled before final lot inspection and documentation.',
  },
  {
    icon: verificationIcon,
    title: 'Third-Party Verification',
    text: 'Selected lots are tested by SGS or other accredited labs. COA provided with every shipment.',
  },
  {
    icon: shipmentIcon,
    title: 'Pre-Shipment Inspection',
    text: 'Phytosanitary inspection and customs documentation completed prior to container loading.',
  },
];
