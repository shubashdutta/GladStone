import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "../../main";
import { deleteApi, get, post, put } from "../../api/client";
import { getValue } from "../../utils/object";

const PAYROLL_QUERY = {
  payroll: "payroll",
};

export const useGetAllPayroll = ({
  page = 1,
  limit = 10,
  refetchData = false,
}) =>
  useQuery({
    queryKey: [PAYROLL_QUERY.payroll, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/payroll/?page=${page}&limit=${limit}`,
      }),
  });

export const useAddPayroll = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/payroll",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [PAYROLL_QUERY.payroll],
      });
      return response;
    },
  });

export const useUpdatePayrollDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/payroll/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [PAYROLL_QUERY.payroll],
      });
      return response;
    },
  });

export const useUpdatePayrollStatus = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/payroll/change-status/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [PAYROLL_QUERY.payroll],
      });
      return response;
    },
  });

export const useGetSinglePayrollDetails = (id: string) =>
  useQuery({
    queryKey: [PAYROLL_QUERY.payroll, id],
    queryFn: () => get({ url: `api/v1/payroll/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "payroll");
    },
  });

export const useDeletePayroll = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/payroll/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [PAYROLL_QUERY.payroll],
      });
      return response;
    },
  });
