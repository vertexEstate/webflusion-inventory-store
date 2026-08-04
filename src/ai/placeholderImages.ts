import { BusinessType } from './types';

const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?ixlib=rb-4.0.3&auto=format&fit=crop&w=${w}&q=80`;

export const PLACEHOLDER_IMAGES: Record<BusinessType | 'default', string[]> = {
  'Real Estate': [
    unsplash('photo-1600596542815-ffad4c1539a9'),
    unsplash('photo-1600585154340-be6161a56a0c'),
    unsplash('photo-1613490493571-7fde8acd602c'),
    unsplash('photo-1512917774080-9991f1c4c750'),
  ],
  Restaurant: [
    unsplash('photo-1517248135467-4c7edcad34c4'),
    unsplash('photo-1414235077428-338989a2e8c0'),
    unsplash('photo-1559339352-11d035aa65de'),
    unsplash('photo-1466978913421-dad94ebd88da'),
  ],
  'Marketing Agency': [
    unsplash('photo-1497366216548-37526070297c'),
    unsplash('photo-1522071820081-009f0129c71c'),
    unsplash('photo-1552664730-d307ca884978'),
  ],
  'Law Firm': [
    unsplash('photo-1589829545856-d10d557cf95f'),
    unsplash('photo-1507679799987-c73779587ccf'),
  ],
  'Software Company': [
    unsplash('photo-1498050108023-c5249f4df085'),
    unsplash('photo-1555066931-4365d14bab8c'),
  ],
  Doctor: [unsplash('photo-1519494026892-80bbd2d6fd0d'), unsplash('photo-1576091160399-112ba8d25d1d')],
  Clinic: [unsplash('photo-1519494026892-80bbd2d6fd0d'), unsplash('photo-1631217868264-e5b1ff5d8801')],
  Hospital: [unsplash('photo-1519494026892-80bbd2d6fd0d'), unsplash('photo-1586773860418-d47edc0df87a')],
  Gym: [unsplash('photo-1534438327276-14e5300c3a48'), unsplash('photo-1571902943202-507ec2618e8f')],
  Salon: [unsplash('photo-1560066984-138d9834a058'), unsplash('photo-1522337360788-8eee13da2872')],
  Freelancer: [unsplash('photo-1497366754035-f200968a6e72'), unsplash('photo-1522202176988-66273c2fd55f')],
  Photographer: [
    unsplash('photo-1452587925148-ce544e47e32e'),
    unsplash('photo-1492691527719-9d1e07e534b4'),
  ],
  'Ecommerce Store': [
    unsplash('photo-1441986300917-64674bd600d8'),
    unsplash('photo-1472851294608-062f824d29cc'),
  ],
  Builder: [unsplash('photo-1504307651254-35680f356dfd'), unsplash('photo-1541888946425-d81bb19240f5')],
  Architect: [unsplash('photo-1487958449943-2429e8be8625'), unsplash('photo-1503387762-592deb58ef4e')],
  'Car Dealer': [unsplash('photo-1492144534655-ae79c964c9d7'), unsplash('photo-1503376780353-7ebb827c2663')],
  'Travel Agency': [unsplash('photo-1488646953014-85cb44e25828'), unsplash('photo-1469854523086-cc02fe5d8800')],
  Education: [unsplash('photo-1523050854058-8df90110c9f1'), unsplash('photo-1427504494785-3a9ca7044f45')],
  NGO: [unsplash('photo-1469571486292-0fba9766634c'), unsplash('photo-153262934542-8c41295c3922')],
  Finance: [unsplash('photo-1554224155-6726b3ff858f'), unsplash('photo-1551288049-bebda4e38f71')],
  Other: [unsplash('photo-1497366216548-37526070297c'), unsplash('photo-1557804506-669a67965ba0')],
  default: [unsplash('photo-1497366216548-37526070297c'), unsplash('photo-1557804506-669a67965ba0')],
};

export const SUGGESTED_COLORS: Record<BusinessType, { primary: string; secondary: string }> = {
  'Real Estate': { primary: '#C9A962', secondary: '#1C1C1C' },
  Restaurant: { primary: '#D4522A', secondary: '#2D1810' },
  'Marketing Agency': { primary: '#6366F1', secondary: '#0F172A' },
  'Law Firm': { primary: '#1E3A5F', secondary: '#C9A962' },
  'Software Company': { primary: '#3B82F6', secondary: '#0F172A' },
  Doctor: { primary: '#0EA5E9', secondary: '#F0F9FF' },
  Clinic: { primary: '#14B8A6', secondary: '#F0FDFA' },
  Hospital: { primary: '#2563EB', secondary: '#EFF6FF' },
  Gym: { primary: '#EF4444', secondary: '#1C1C1C' },
  Salon: { primary: '#EC4899', secondary: '#FDF2F8' },
  Freelancer: { primary: '#8B5CF6', secondary: '#1C1C1C' },
  Photographer: { primary: '#78716C', secondary: '#1C1917' },
  'Ecommerce Store': { primary: '#10B981', secondary: '#064E3B' },
  Builder: { primary: '#F59E0B', secondary: '#292524' },
  Architect: { primary: '#64748B', secondary: '#0F172A' },
  'Car Dealer': { primary: '#DC2626', secondary: '#1C1C1C' },
  'Travel Agency': { primary: '#0D9488', secondary: '#042F2E' },
  Education: { primary: '#4F46E5', secondary: '#1E1B4B' },
  NGO: { primary: '#059669', secondary: '#064E3B' },
  Finance: { primary: '#1D4ED8', secondary: '#172554' },
  Other: { primary: '#EAB308', secondary: '#1A1A1A' },
};

export function getImagesForType(type: BusinessType | ''): string[] {
  if (!type) return PLACEHOLDER_IMAGES.default;
  return PLACEHOLDER_IMAGES[type] ?? PLACEHOLDER_IMAGES.default;
}
