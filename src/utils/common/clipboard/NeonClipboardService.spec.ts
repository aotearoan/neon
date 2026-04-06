import { NeonClipboardSupport } from './NeonClipboardService';
import { describe, expect, it, vi } from 'vitest';

describe('NeonClipboardService', () => {
  it('copies to clipboard', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn() },
      writable: true,
    });

    const toCopy = 'xdd';
    const clippy = new NeonClipboardSupport();
    await clippy.copyTo(toCopy);
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(toCopy);
  });
});
