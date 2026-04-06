import type { MockInstance } from 'vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { NeonDialogMessage } from '@/model/feedback/dialog/NeonDialogMessage';
import { NeonEventBus } from '@/utils/common/event/NeonEventBus';
import { nextTick } from 'vue';
import { NeonDialogService } from './NeonDialogService';

describe('NeonDialogService', () => {
  let eventBusSpy: MockInstance | null = null;

  beforeEach(() => {
    vi.useFakeTimers();
    eventBusSpy = vi.spyOn(NeonEventBus, 'emit');
  });

  afterEach(() => {
    vi.resetAllMocks();
    vi.useRealTimers();
  });

  it('emits show dialog', async () => {
    const dialogMessage: NeonDialogMessage = {
      title: 'Dialog title',
      question: 'Dialog question',
    };
    NeonDialogService.show(dialogMessage);
    vi.runAllTicks();
    vi.runAllTimers();
    await nextTick();

    expect(eventBusSpy).toHaveBeenNthCalledWith(1, NeonDialogService.resolveEventKey, false);
    expect(eventBusSpy).toHaveBeenNthCalledWith(2, NeonDialogService.generateEventKey(), dialogMessage);
  });

  it('emits resolve event', () => {
    const key = true;
    NeonDialogService.resolve(key);
    expect(eventBusSpy).toHaveBeenCalledWith('neon--dialog-resolve', key);
  });

  it('generates event key', () => {
    expect(NeonDialogService.generateEventKey()).toEqual('neon--dialog');
  });
});
