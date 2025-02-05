import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "../../main";
import { deleteApi, get, post, put } from "../../api/client";
import { getValue } from "../../utils/object";

const INCOME_QUERY = {
  income: "income",
};

export const useGetAllIncome = ({
  page = 1,
  limit = 10,
  refetchData = false,
}) =>
  useQuery({
    queryKey: [INCOME_QUERY.income, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/finance/income/?page=${page}&limit=${limit}`,
      }),
  });

export const useAddIncome = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/income",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [INCOME_QUERY.income],
      });
      return response;
    },
  });

export const useAddIncomeBranch = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/income/branch",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [INCOME_QUERY.income],
      });
      return response;
    },
  });

export const useUpdateIncomeDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/income/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [INCOME_QUERY.income],
      });
      return response;
    },
  });

export const useUpdateIncomeStatus = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/finance/income/change-status/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [INCOME_QUERY.income],
      });
      return response;
    },
  });

export const useGetSingleIncomeDetails = (id: string) =>
  useQuery({
    queryKey: [INCOME_QUERY.income, id],
    queryFn: () => get({ url: `api/v1/finance/income/${id}/` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "income");
    },
  });

export const useDeleteIncome = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/client/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [INCOME_QUERY.income],
      });
      return response;
    },
  });
