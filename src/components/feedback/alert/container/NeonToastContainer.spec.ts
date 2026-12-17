import type { RenderResult } from '@testing-library/vue';
import { fireEvent, render } from '@testing-library/vue';
import NeonToastContainer from './NeonToastContainer.vue';
import { NeonAlertLevel } from '@/model/feedback/alert/NeonAlertLevel';
import { nextTick } from 'vue';
import { NeonToastService } from '@/utils/feedback/toast/NeonToastService';
import { beforeEach, describe, expect, it } from 'vitest';
import { NeonVerticalPosition } from '@/model/common/position/NeonVerticalPosition';

describe('NeonToastContainer', () => {
  const msg = { id: 42, level: NeonAlertLevel.Info, title: 'test', dismissible: true };
  let harness: RenderResult;

  beforeEach(() => {
    harness = render(NeonToastContainer, {
      props: { modelValue: [msg], placement: NeonVerticalPosition.Top },
    });
  });

  it('removes toast on close', async () => {
    // given
    const { emitted, getByText } = harness;
    // when
    await fireEvent.click(getByText(msg.title));
    // then
    expect(emitted()['update:modelValue'][0]).toEqual([[]]);
  });

  it('removes message programmatically', async () => {
    // given
    NeonToastService.info({ key: 'test', title: 'test', dismissible: false });
    await nextTick();
    NeonToastService.remove('test');
    await nextTick();

    const { html } = render(NeonToastContainer, {
      props: { modelValue: [], placement: NeonVerticalPosition.Top },
    });
    // then
    expect(html()).toMatchSnapshot();
  });
});
