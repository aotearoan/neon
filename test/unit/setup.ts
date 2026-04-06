import { RegisterIcons } from '@/utils/common/icons/RegisterIcons';
import { vi } from 'vitest';

console.error = () => {};

RegisterIcons.register();

global.PACKAGE_VERSION = '0.0.0';
window.scrollTo = () => {};

global.IntersectionObserver = vi.fn(() => ({
  observe: () => vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
  root: {},
  thresholds: [1.0],
  rootMargin: '0px',
  takeRecords: vi.fn(),
}));

HTMLElement.prototype.scrollIntoView = () => {};
