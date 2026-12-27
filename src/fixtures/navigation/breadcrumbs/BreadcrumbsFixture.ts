import type { NeonBreadcrumbLink } from '@/model/navigation/breadcrumbs/NeonBreadcrumbLink';

export const breadcrumbsFixture = (): NeonBreadcrumbLink[] => [
  {
    label: 'Level 1',
    url: '/level-1',
  },
  {
    label: 'Level 2',
    url: '/level-1/level-2',
  },
  {
    label: '1234-5678-90',
    url: '/level-1/level-2/1234-5678-90',
  },
];

export const breadcrumbsTextOnlyFixture = (): NeonBreadcrumbLink[] => [
  {
    label: 'Level 1',
    url: '/level-1',
  },
  {
    label: 'Level 2',
    url: '/level-1/level-2',
  },
  {
    label: '1234-5678-90',
  },
];
