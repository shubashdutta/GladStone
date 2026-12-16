import { useCallback, useMemo, useState } from "react";
import {
  CustomPaginationProps,
  DEFAULT_PAGE_SIZE_OPTIONS,
  PageSizeValue,
  UsePaginationStateOptions,
  UsePaginationStateReturn,
} from "./types";

export function usePaginationState(
  options: UsePaginationStateOptions = {},
): UsePaginationStateReturn {
  const {
    initialPage = 1,
    initialPageSize = DEFAULT_PAGE_SIZE_OPTIONS[0],
    allLimit = 10000,
  } = options;

  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [pageSize, setPageSize] = useState<PageSizeValue>(initialPageSize);

  const limit = useMemo(() => {
    if (pageSize === "all") return allLimit;
    return Math.max(1, pageSize);
  }, [pageSize, allLimit]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(Math.max(1, page));
  }, []);

  const handlePageSizeChange = useCallback((nextSize: PageSizeValue) => {
    setPageSize(nextSize);
    setCurrentPage(1);
  }, []);

  const resetPagination = useCallback(() => {
    setCurrentPage(initialPage);
    setPageSize(initialPageSize);
  }, [initialPage, initialPageSize]);

  const paginateItems = useCallback(
    <T>(items: T[]): T[] => {
      if (pageSize === "all") return items;
      const safeLimit = Math.max(1, pageSize);
      const start = (Math.max(1, currentPage) - 1) * safeLimit;
      return items.slice(start, start + safeLimit);
    },
    [currentPage, pageSize],
  );

  const getPaginationProps = useCallback(
    (
      totalItems: number,
    ): Pick<
      CustomPaginationProps,
      | "currentPage"
      | "pageSize"
      | "totalItems"
      | "onPageChange"
      | "onPageSizeChange"
    > => ({
      currentPage,
      pageSize,
      totalItems,
      onPageChange: handlePageChange,
      onPageSizeChange: handlePageSizeChange,
    }),
    [currentPage, pageSize, handlePageChange, handlePageSizeChange],
  );

  return {
    currentPage,
    pageSize,
    limit,
    setCurrentPage,
    handlePageChange,
    handlePageSizeChange,
    resetPagination,
    paginateItems,
    getPaginationProps,
  };
}
