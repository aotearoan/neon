import { NeonScrollUtils } from './NeonScrollUtils';
import { describe, expect, it } from 'vitest';

describe('NeonScrollUtils', () => {
  it('scrolls into view no offset', () => {
    const element = {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      parentElement: {
        scrollTop: 0,
      },
      offsetTop: 0,
      offsetHeight: 0,
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    NeonScrollUtils.scrollIntoView(element);
    expect(element.parentElement.scrollTop).toEqual(0);
  });

  it('scrolls into view with parent scroll top', () => {
    const element = {
      parentElement: {
        scrollTop: 300,
      },
      offsetTop: 200,
      offsetHeight: 0,
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    NeonScrollUtils.scrollIntoView(element);
    expect(element.parentElement.scrollTop).toEqual(200);
  });

  it('scrolls into view with offset top', () => {
    const element = {
      parentElement: {
        scrollTop: 0,
      },
      offsetTop: 200,
      offsetHeight: 0,
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    NeonScrollUtils.scrollIntoView(element);
    expect(element.parentElement.scrollTop).toEqual(200);
  });

  it('does not scroll when element is already in view and no adjustment is needed', () => {
    const element = {
      parentElement: {
        scrollTop: 100,
      },
      offsetTop: 150,
      offsetHeight: 20,
    };
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    NeonScrollUtils.scrollIntoView(element);
    expect(element.parentElement.scrollTop).toEqual(100); // No scroll needed
  });
});
