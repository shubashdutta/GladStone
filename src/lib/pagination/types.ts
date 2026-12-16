export const DEFAULT_PAGE_SIZE_OPTIONS = [50, 100, 150, 200, 500] as const;

export type PageSizeValue = number | "all";

export interface CustomPaginationProps {
  currentPage: number;
  pageSize: PageSizeValue;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: PageSizeValue) => void;
  includeAll?: boolean;
  pageSizeOptions?: readonly number[];
  pageSizeLabel?: string;
  disabled?: boolean;
  className?: string;
}

export interface UsePaginationStateOptions {
  initialPage?: number;
  initialPageSize?: PageSizeValue;
  allLimit?: number;
}

export interface UsePaginationStateReturn {
  currentPage: number;
  pageSize: PageSizeValue;
  limit: number;
  setCurrentPage: (page: number) => void;
  handlePageChange: (page: number) => void;
  handlePageSizeChange: (pageSize: PageSizeValue) => void;
  resetPagination: () => void;
  paginateItems: <T>(items: T[]) => T[];
  getPaginationProps: (
    totalItems: number,
  ) => Pick<
    CustomPaginationProps,
    | "currentPage"
    | "pageSize"
    | "totalItems"
    | "onPageChange"
    | "onPageSizeChange"
  >;
}
