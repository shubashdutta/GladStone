import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "../../main";
import { deleteApi, get, post, put } from "../../api/client";
import { getValue } from "../../utils/object";

const EXPENSES_QUERY = {
  expense: "expense",
  expenseCategory: "expenseCategory",
};

export const useGetAllExpenses = ({
  page = 1,
  limit = 10,
  refetchData = false,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [EXPENSES_QUERY.expense, limit, page, refetchData, filter],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/finance/expense/?page=${page}&limit=${limit}${filterQuery}`,
      });
    },
  });
export const useGetAllExpensesCategory = ({
  page = 1,
  limit = 10,
  refetchData = false,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [EXPENSES_QUERY.expenseCategory, limit, page, refetchData, filter],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/finance/expense-category/?page=${page}&limit=${limit}${filterQuery}`,
      });
    },
  });
export const useAddExpenses = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/finance/expense",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [EXPENSES_QUERY.expense],
      });
      return response;
    },
  });
export const useAddExpensesCategory = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/finance/expense-category",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [EXPENSES_QUERY.expenseCategory],
      });
      return response;
    },
  });

export const useUpdateExpensesDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/finance/expense/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [EXPENSES_QUERY.expense],
      });
      return response;
    },
  });
export const useUpdateExpensesCategoryDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/finance/expense-category/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [EXPENSES_QUERY.expenseCategory],
      });
      return response;
    },
  });

export const useGetSingleExpensesDetails = (id: string) =>
  useQuery({
    queryKey: [EXPENSES_QUERY.expense, id],
    queryFn: () => get({ url: `api/v1/finance/expense/${id}/` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "expense");
    },
  });

export const useDeleteExpenses = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/finance/expense/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [EXPENSES_QUERY.expense],
      });
      return response;
    },
  });
export const useDeleteExpensesCategory = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/finance/expense-category/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [EXPENSES_QUERY.expenseCategory],
      });
      return response;
    },
  });
