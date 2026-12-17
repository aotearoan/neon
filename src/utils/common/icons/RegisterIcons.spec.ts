import { RegisterIcons } from './RegisterIcons';
import { NeonIconRegistry } from './NeonIconRegistry';
import { describe, expect, it } from 'vitest';

describe('RegisterIcons', () => {
  it('registers icons', () => {
    RegisterIcons.register();
    expect(NeonIconRegistry.list().length).toBeGreaterThan(0);
  });
});
