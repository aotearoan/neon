import type { NeonPaginationModel } from '@/model/navigation/pagination/NeonPaginationModel';

export const PaginationFixture = (total: number): NeonPaginationModel => ({
  page: 1,
  urlTemplate: '/test?page={page}',
  total,
  pageSize: 10,
  displayFirstAndLast: true,
});

export const PaginationFixtureNoUrl = (
  total: number,
  page: number = 1,
  pageSize: number = 10,
): NeonPaginationModel => ({
  page,
  total,
  pageSize,
  displayFirstAndLast: true,
});
