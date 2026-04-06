import { NeonDateUtils } from './NeonDateUtils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('NeonDateUtils', () => {
  beforeEach(() => {
    vi.useFakeTimers().setSystemTime(new Date('2023-03-16T12:13:14Z'));
  });

  afterEach(() => {
    vi.useFakeTimers().clearAllTimers();
  });

  it('formats a date', () => {
    vi.spyOn(NeonDateUtils, 'stringToNeonDate');
    const inputDate = new Date('2023-08-05T00:00:00.000Z');
    const result = NeonDateUtils.formatDate(inputDate);
    expect(result).toBe('Aug 05');
    expect(NeonDateUtils.stringToNeonDate).toHaveBeenCalledWith(inputDate.toISOString());
  });

  it('formats a date with the time', () => {
    vi.spyOn(NeonDateUtils, 'stringToNeonDate');
    const inputDate = '2023-08-05T14:05:00.000Z';
    const result = NeonDateUtils.formatISOStringToDateAndTime(inputDate);
    expect(result).toBe('05 Aug 2023, 14:05');
    expect(NeonDateUtils.stringToNeonDate).toHaveBeenCalledWith(inputDate);
  });

  it('formats a date with the time including seconds', () => {
    vi.spyOn(NeonDateUtils, 'stringToNeonDate');
    const inputDate = '2023-08-05T14:05:00.000Z';
    const result = NeonDateUtils.formatISOStringToDateAndTime(inputDate, true);
    expect(result).toBe('05 Aug 2023, 14:05:00');
    expect(NeonDateUtils.stringToNeonDate).toHaveBeenCalledWith(inputDate);
  });

  it('converts a string to a NeonDate', () => {
    expect(NeonDateUtils.stringToNeonDate('2023-01-01T00:13:05Z')).toEqual({
      day: 1,
      dayFormatted: '01',
      month: 1,
      monthLongName: 'January',
      monthShortName: 'Jan',
      time: '00:13:05',
      timeShort: '00:13',
      year: 2023,
      yearFormatted: '2023',
    });
  });

  it('converts a string to a NeonDate with timezone', () => {
    expect(NeonDateUtils.stringToNeonDate('2023-01-01T00:13:05+03:00')).toEqual({
      day: 31,
      dayFormatted: '31',
      month: 12,
      monthLongName: 'December',
      monthShortName: 'Dec',
      time: '21:13:05',
      timeShort: '21:13',
      year: 2022,
      yearFormatted: '2022',
    });
  });

  it('converts a string to a NeonDate, date only', () => {
    expect(NeonDateUtils.stringToNeonDate('2023-01-01')).toEqual({
      day: 1,
      dayFormatted: '01',
      month: 1,
      monthLongName: 'January',
      monthShortName: 'Jan',
      year: 2023,
      yearFormatted: '2023',
    });
  });

  it('converts a string to a NeonDate, no seconds', () => {
    expect(NeonDateUtils.stringToNeonDate('2023-01-01T12:13')).toEqual({
      day: 1,
      dayFormatted: '01',
      month: 1,
      monthLongName: 'January',
      monthShortName: 'Jan',
      time: '12:13',
      timeShort: '12:13',
      year: 2023,
      yearFormatted: '2023',
    });
  });

  it('date to iso', () => {
    expect(NeonDateUtils.dateToIso(new Date('2023-02-01'))).toEqual('2023-02-01');
  });

  it('date to iso with time', () => {
    expect(NeonDateUtils.dateToIso(new Date('2023-02-01T12:12:12Z'), true)).toEqual('2023-02-01T12:12:12.000Z');
  });

  it('dmy to iso', () => {
    expect(NeonDateUtils.dmyToIso(17, 11, 2023)).toEqual('2023-11-17');
    expect(NeonDateUtils.dmyToIso(7, 2, 2023)).toEqual('2023-02-07');
  });

  it('generates dowNames', () => {
    expect(NeonDateUtils.dowNames('es-AR')).toEqual(['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom']);
  });

  it('generates long dowNames', () => {
    expect(NeonDateUtils.dowNames('es-AR', 'long')).toEqual([
      'lunes',
      'martes',
      'miércoles',
      'jueves',
      'viernes',
      'sábado',
      'domingo',
    ]);
  });

  it('generates dowNames missing locale', () => {
    expect(NeonDateUtils.dowNames()).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
  });

  it('generates monthNames', () => {
    expect(NeonDateUtils.monthNames('es-AR')).toEqual([
      'ene',
      'feb',
      'mar',
      'abr',
      'may',
      'jun',
      'jul',
      'ago',
      'sept',
      'oct',
      'nov',
      'dic',
    ]);
  });

  it('generates long monthNames', () => {
    expect(NeonDateUtils.monthNames('es-AR', 'long')).toEqual([
      'enero',
      'febrero',
      'marzo',
      'abril',
      'mayo',
      'junio',
      'julio',
      'agosto',
      'septiembre',
      'octubre',
      'noviembre',
      'diciembre',
    ]);
  });

  it('generates monthNames missing locale', () => {
    expect(NeonDateUtils.monthNames()).toEqual([
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ]);
  });

  it('generates calendar configs', () => {
    expect(NeonDateUtils.toCalendarConfiguration()).toEqual({
      dates: [
        [null, null, 1, 2, 3, 4, 5],
        [6, 7, 8, 9, 10, 11, 12],
        [13, 14, 15, 16, 17, 18, 19],
        [20, 21, 22, 23, 24, 25, 26],
        [27, 28, 29, 30, 31, null, null],
      ],
      dowNames: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      dowLongNames: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      lastDayOfMonth: 31,
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      monthLongNames: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ],
      pageDecadeStart: 2020,
      pageMonth: 3,
      pageMonthName: 'March',
      pageYear: 2023,
      today: {
        day: 16,
        dayFormatted: '16',
        month: 3,
        monthLongName: 'March',
        monthShortName: 'Mar',
        year: 2023,
        yearFormatted: '2023',
      },
    });
  });

  it('generates calendar configs with selected date', () => {
    expect(NeonDateUtils.toCalendarConfiguration('2023-03-18', 3, 2023)).toEqual({
      dates: [
        [null, null, 1, 2, 3, 4, 5],
        [6, 7, 8, 9, 10, 11, 12],
        [13, 14, 15, 16, 17, 18, 19],
        [20, 21, 22, 23, 24, 25, 26],
        [27, 28, 29, 30, 31, null, null],
      ],
      dowNames: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      dowLongNames: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      lastDayOfMonth: 31,
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      monthLongNames: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ],
      pageDecadeStart: 2020,
      pageMonth: 3,
      pageMonthName: 'March',
      pageYear: 2023,
      selected: {
        day: 18,
        dayFormatted: '18',
        month: 3,
        monthLongName: 'March',
        monthShortName: 'Mar',
        year: 2023,
        yearFormatted: '2023',
      },
      today: {
        day: 16,
        dayFormatted: '16',
        month: 3,
        monthLongName: 'March',
        monthShortName: 'Mar',
        year: 2023,
        yearFormatted: '2023',
      },
    });
  });
});
