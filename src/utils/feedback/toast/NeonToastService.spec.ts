import { NeonEventBus } from '@/utils/common/event/NeonEventBus';
import { NeonToastService } from '@/utils/feedback/toast/NeonToastService';
import { NeonVerticalPosition } from '@/model/common/position/NeonVerticalPosition';
import { NeonAlertLevel } from '@/model/feedback/alert/NeonAlertLevel';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('NeonToastService', () => {
  let eventBusSpy: NeonEventBus | null = null;

  beforeEach(() => {
    eventBusSpy = vi.spyOn(NeonEventBus, 'emit');
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it('emits info alert', () => {
    const infoMessage = {
      title: 'Info title',
      message: 'Info message',
      placement: NeonVerticalPosition.Top,
      duration: 42,
      dismissible: true,
    };
    NeonToastService.info(infoMessage);
    expect(eventBusSpy).toHaveBeenCalledWith('neon--toast-info', infoMessage);
  });

  it('emits success alert', () => {
    const infoMessage = {
      title: 'Success title',
      message: 'Success message',
      placement: NeonVerticalPosition.Top,
      duration: 42,
      dismissible: true,
    };
    NeonToastService.success(infoMessage);
    expect(eventBusSpy).toHaveBeenCalledWith('neon--toast-success', infoMessage);
  });

  it('emits warn alert', () => {
    const infoMessage = {
      title: 'Warn title',
      message: 'Warn message',
      placement: NeonVerticalPosition.Top,
      duration: 42,
      dismissible: true,
    };
    NeonToastService.warn(infoMessage);
    expect(eventBusSpy).toHaveBeenCalledWith('neon--toast-warn', infoMessage);
  });

  it('emits error alert', () => {
    const infoMessage = {
      title: 'Error title',
      message: 'Error message',
      placement: NeonVerticalPosition.Top,
      duration: 42,
      dismissible: true,
    };
    NeonToastService.error(infoMessage);
    expect(eventBusSpy).toHaveBeenCalledWith('neon--toast-error', infoMessage);
  });

  it('emits remove toast', () => {
    const key = 'test-key';
    NeonToastService.remove(key);
    expect(eventBusSpy).toHaveBeenCalledWith('neon--toast-remove', key);
  });

  it('generates event key', () => {
    expect(NeonToastService.generateEventKey(NeonAlertLevel.Error)).toEqual('neon--toast-error');
  });
});
