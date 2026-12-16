import React from "react";
import {
  CustomPaginationProps,
  DEFAULT_PAGE_SIZE_OPTIONS,
  PageSizeValue,
} from "./types";

export const CustomPagination: React.FC<CustomPaginationProps> = ({
  currentPage,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  includeAll = false,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  pageSizeLabel = "Rows per page:",
  disabled = false,
  className = "",
}) => {
  const isAll = pageSize === "all";
  const effectiveLimit = isAll
    ? Math.max(totalItems, 1)
    : Math.max(1, Number(pageSize) || DEFAULT_PAGE_SIZE_OPTIONS[0]);

  const totalPages = isAll
    ? 1
    : Math.max(1, Math.ceil(totalItems / effectiveLimit));

  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  const startItem =
    totalItems === 0 ? 0 : isAll ? 1 : (safePage - 1) * effectiveLimit + 1;

  const endItem =
    totalItems === 0
      ? 0
      : isAll
        ? totalItems
        : Math.min(safePage * effectiveLimit, totalItems);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const raw = e.target.value;
    const nextValue: PageSizeValue = raw === "all" ? "all" : Number(raw);
    onPageSizeChange(nextValue);
    onPageChange(1);
  };

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 bg-white px-4 py-3 text-sm ${className}`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-gray-700">
          <span>{pageSizeLabel}</span>
          <select
            value={String(pageSize)}
            disabled={disabled}
            onChange={handleSelectChange}
            className="rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-sm font-medium text-gray-800 focus:border-blue-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pageSizeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
            {includeAll && <option value="all">All</option>}
          </select>
        </label>

        <span className="text-gray-500">
          Showing{" "}
          <strong className="font-semibold text-gray-800">{startItem}</strong>–
          <strong className="font-semibold text-gray-800">{endItem}</strong> of{" "}
          <strong className="font-semibold text-gray-800">{totalItems}</strong>
        </span>
      </div>

      {!isAll && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={disabled || safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
            className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Prev
          </button>

          <span className="px-2 text-gray-700">
            Page <strong className="font-semibold">{safePage}</strong> of{" "}
            <strong className="font-semibold">{totalPages}</strong>
          </span>

          <button
            type="button"
            disabled={disabled || safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
            className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};
