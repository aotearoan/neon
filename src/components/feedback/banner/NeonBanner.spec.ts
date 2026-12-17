import type { RenderResult } from '@testing-library/vue';
import { render } from '@testing-library/vue';
import NeonBanner from './NeonBanner.vue';
import { NeonBannerService } from '@/utils/feedback/banner/NeonBannerService';
import { nextTick } from 'vue';
import type { MockInstance } from 'vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('NeonBanner', () => {
  let harness: RenderResult;
  let callbackMock: MockInstance;

  beforeEach(() => {
    harness = render(NeonBanner);
    callbackMock = vi.fn();
  });

  it('matches snapshot', async () => {
    // given
    NeonBannerService.info({
      message: 'test message',
      action: { label: 'dismiss', callback: callbackMock as unknown as () => void },
    });
    await nextTick();
    const { html } = harness;
    // then
    expect(html()).toMatchSnapshot();
  });

  it('removes message', async () => {
    // given
    NeonBannerService.info({
      key: 'test',
      message: 'test message',
      action: { label: 'dismiss', callback: callbackMock as unknown as () => void },
    });
    await nextTick();
    NeonBannerService.remove('test');
    await nextTick();

    const { html } = harness;
    // then
    expect(html()).toMatchSnapshot();
  });
});
