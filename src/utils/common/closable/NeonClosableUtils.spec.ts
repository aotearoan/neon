import { NeonClosableUtils } from './NeonClosableUtils';
import { describe, expect, it, vi } from 'vitest';

describe('NeonClosableUtils', () => {
  it('open adds document body class', () => {
    // given
    const close = vi.fn();
    const closableUtils = new NeonClosableUtils(document.documentElement, close);
    // when
    closableUtils.open();
    // then
    expect(document.body.classList.contains('neon-closable--open')).toEqual(true);
  });

  it('close removes document body class', () => {
    // given
    const close = vi.fn();
    const closableUtils = new NeonClosableUtils(document.documentElement, close);
    // when
    closableUtils.open();
    closableUtils.close();
    // then
    expect(document.body.classList.contains('neon-closable--open')).toEqual(false);
  });

  it('escape key listener calls close', () => {
    // given
    const closableUtils = new NeonClosableUtils(document.documentElement, close);
    const closeFn = closableUtils.close;
    closableUtils.close = vi.fn();
    // when
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    closableUtils.escapeKeyListener({ key: 'Escape' });
    // then
    expect(closableUtils.close).toHaveBeenCalled();
    closableUtils.close = closeFn;
  });

  it('escape key listener does not call close', () => {
    // given
    const closableUtils = new NeonClosableUtils(document.documentElement, close);
    const closeFn = closableUtils.close;
    closableUtils.close = vi.fn();
    // when
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    closableUtils.escapeKeyListener({ key: 'Enter' });
    // then
    expect(closableUtils.close).not.toHaveBeenCalled();
    closableUtils.close = closeFn;
  });

  it('adds and removes event listeners', () => {
    // given
    const addListenerFn = document.addEventListener;
    const removeListenerFn = document.removeEventListener;
    document.addEventListener = vi.fn();
    document.removeEventListener = vi.fn();
    const closableUtils = new NeonClosableUtils(document.documentElement, vi.fn());
    // when
    expect(document.addEventListener).toHaveBeenCalledTimes(3);
    closableUtils.destroy();
    // then
    expect(document.removeEventListener).toHaveBeenCalledTimes(3);
    document.addEventListener = addListenerFn;
    document.removeEventListener = removeListenerFn;
  });
});
