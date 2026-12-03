import work1 from '@/assets/generated/work-1.webp';
import work2 from '@/assets/generated/work-2.webp';
import work3 from '@/assets/generated/work-3.webp';
import work4 from '@/assets/generated/work-4.webp';
import studio from '@/assets/generated/studio.webp';
export const projects = [
    { title: 'Lumen Gallery', type: 'Cultural', year: '2026', image: work1, alt: 'Concrete gallery lit by a single skylight beam' },
    { title: 'Spiral Archive', type: 'Interior', year: '2025', image: work2, alt: 'Stone spiral staircase seen from below' },
    { title: 'Still Objects', type: 'Product', year: '2024', image: work3, alt: 'Ceramic vase and linen on a travertine plinth' },
    { title: 'Casa Horizonte', type: 'Residence', year: '2023', image: work4, alt: 'Desert house with a reflecting pool at golden hour' },
];
export const services = [
    { name: 'Architecture', desc: 'Residences, pavilions and cultural buildings shaped by light.', image: work4 },
    { name: 'Interiors', desc: 'Spaces edited down to what matters — material, proportion, air.', image: work2 },
    { name: 'Objects', desc: 'Furniture and small editions made with craftspeople we trust.', image: work3 },
    { name: 'Identity', desc: 'Naming, typography and systems for brands that whisper.', image: studio },
];
