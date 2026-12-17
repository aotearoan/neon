import { NeonTooltipPlacementUtils } from '@/utils/feedback/tooltip/NeonTooltipPlacementUtils';
import { NeonPosition } from '@/model/common/position/NeonPosition';
import { beforeEach, describe, expect, it } from 'vitest';

describe('NeonTooltipPlacementUtils', () => {
  beforeEach(() => {
    Object.defineProperty(global.document.body, 'getBoundingClientRect', {
      value: () => ({
        bottom: 400,
        height: 400,
        left: 0,
        right: 400,
        top: 0,
        width: 400,
        x: 0,
        y: 0,
      }),
      writable: true,
    });

    Object.defineProperty(global.document.documentElement, 'clientWidth', {
      value: 400,
      writable: true,
    });

    Object.defineProperty(global.document.documentElement, 'clientHeight', {
      value: 400,
      writable: true,
    });
  });

  it('calculate same placement Bottom', () => {
    // given
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const triggerElement: HTMLElement = {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      getBoundingClientRect: () => ({ top: 0, left: 0, bottom: 100, right: 100 }),
      offsetHeight: 100,
      offsetWidth: 100,
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const contentElement: HTMLElement = {
      offsetHeight: 100,
      offsetWidth: 100,
    };
    const placement = NeonPosition.Bottom;
    // when / then
    expect(NeonTooltipPlacementUtils.calculatePlacement(triggerElement, contentElement, placement)).toEqual(
      NeonPosition.Bottom,
    );
  });

  it('calculate same placement Top', () => {
    // given
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const triggerElement: HTMLElement = {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      getBoundingClientRect: () => ({ top: 300, left: 0, bottom: 400, right: 100 }),
      offsetHeight: 100,
      offsetWidth: 100,
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const contentElement: HTMLElement = {
      offsetHeight: 100,
      offsetWidth: 100,
    };
    const placement = NeonPosition.Top;
    // when / then
    expect(NeonTooltipPlacementUtils.calculatePlacement(triggerElement, contentElement, placement)).toEqual(
      NeonPosition.Top,
    );
  });

  it('calculate same placement Right', () => {
    // given
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const triggerElement: HTMLElement = {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      getBoundingClientRect: () => ({ top: 0, left: 0, bottom: 100, right: 100 }),
      offsetHeight: 100,
      offsetWidth: 100,
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const contentElement: HTMLElement = {
      offsetHeight: 100,
      offsetWidth: 100,
    };
    const placement = NeonPosition.Right;
    // when / then
    expect(NeonTooltipPlacementUtils.calculatePlacement(triggerElement, contentElement, placement)).toEqual(
      NeonPosition.Right,
    );
  });

  it('calculate same placement Left', () => {
    // given
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const triggerElement: HTMLElement = {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      getBoundingClientRect: () => ({ top: 300, left: 300, bottom: 400, right: 400 }),
      offsetHeight: 100,
      offsetWidth: 100,
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const contentElement: HTMLElement = {
      offsetHeight: 100,
      offsetWidth: 100,
    };
    const placement = NeonPosition.Left;
    // when / then
    expect(NeonTooltipPlacementUtils.calculatePlacement(triggerElement, contentElement, placement)).toEqual(
      NeonPosition.Left,
    );
  });

  it('calculate placement change', () => {
    // given
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const triggerElement: HTMLElement = {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      getBoundingClientRect: () => ({ top: 350, left: 0, bottom: 400, right: 50 }),
      offsetHeight: 50,
      offsetWidth: 50,
    };
    const placementContainer: HTMLElement = {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      getBoundingClientRect: () => ({ top: 100, left: 0, bottom: 400, right: 200 }),
      offsetHeight: 300,
      offsetWidth: 200,
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const contentElement: HTMLElement = {
      offsetHeight: 40,
      offsetWidth: 200,
    };
    const placement = NeonPosition.Bottom;
    // when / then
    expect(
      NeonTooltipPlacementUtils.calculatePlacement(triggerElement, contentElement, placement, placementContainer),
    ).toEqual(NeonPosition.Top);
  });

  it('calculate same when too large', () => {
    // given
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const triggerElement: HTMLElement = {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      getBoundingClientRect: () => ({ top: 350, left: 0, bottom: 400, right: 50 }),
      offsetHeight: 50,
      offsetWidth: 50,
    };
    const placementContainer: HTMLElement = {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      getBoundingClientRect: () => ({ top: 100, left: 0, bottom: 400, right: 200 }),
      offsetHeight: 300,
      offsetWidth: 200,
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const contentElement: HTMLElement = {
      offsetHeight: 4000,
      offsetWidth: 4000,
    };
    const placement = NeonPosition.Bottom;
    // when / then
    expect(
      NeonTooltipPlacementUtils.calculatePlacement(triggerElement, contentElement, placement, placementContainer),
    ).toEqual(NeonPosition.Bottom);
  });
});
