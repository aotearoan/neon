import { NeonDebounceUtils } from './NeonDebounceUtils';
import { waitFor } from '@testing-library/vue';
import { afterEach, describe, expect, it, vi } from 'vitest';

describe('NeonDebounceUtils', () => {
  const setTimeoutSpy = vi.spyOn(global, 'setTimeout');
  const clearTimeoutSpy = vi.spyOn(global, 'clearTimeout');

  afterEach(() => {
    vi.resetAllMocks();
    NeonDebounceUtils.setGlobalDebounceTimeout(0);
  });

  it('debounces when timeout is set', async () => {
    // given
    const debounce = 300;
    NeonDebounceUtils.setGlobalDebounceTimeout(debounce);
    const fn = NeonDebounceUtils.debounce(() => {
      expect(setTimeoutSpy).toHaveBeenCalledWith(expect.anything(), debounce);
    }, undefined);
    // when
    await waitFor(() => {
      fn();
    });
  });

  it('skips debounce when 0', () => {
    // given
    const callback = vi.fn();
    const fn = NeonDebounceUtils.debounce(callback, 0);
    // when
    fn();
    // then
    expect(callback).toHaveBeenCalledTimes(1);
    expect(setTimeoutSpy).not.toHaveBeenCalled();
  });

  it('sets custom debounce timeout', async () => {
    // given
    const debounce = 420;
    const fn = NeonDebounceUtils.debounce(() => {
      expect(setTimeoutSpy).toHaveBeenCalledWith(expect.anything(), debounce);
    }, debounce);
    // when
    await waitFor(() => {
      fn();
    });
  });

  it('clear existing timer', async () => {
    // given
    const debounce = 420;
    const fn = NeonDebounceUtils.debounce((finalCall: boolean) => {
      if (finalCall) {
        expect(clearTimeoutSpy).toHaveBeenCalled();
      }
    }, debounce);
    // when
    await waitFor(() => {
      fn(false);
      fn(true);
    });
  });

  it('calls debounced function once without existing timer', () => {
    vi.useFakeTimers();
    clearTimeoutSpy.mockClear();
    setTimeoutSpy.mockClear();
    const debounce = 300;
    NeonDebounceUtils.setGlobalDebounceTimeout(debounce);

    const fn = vi.fn();
    const debouncedFn = NeonDebounceUtils.debounce(fn, debounce);

    debouncedFn();

    expect(clearTimeoutSpy).not.toHaveBeenCalled();

    vi.advanceTimersByTime(debounce);

    expect(fn).toHaveBeenCalledTimes(1);
  });
});
