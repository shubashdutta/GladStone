import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "../../main";
import { deleteApi, get, post, put } from "../../api/client";
import { getValue } from "../../utils/object";
import { showSuccessMessage } from "../../utils/toast";

const PAYROLL_QUERY = {
  payroll: "payroll",
};

export const useGetAllPayroll = ({
  page = 1,
  limit = 10,
  refetchData = false,
  searchQuery = null as string | null,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [PAYROLL_QUERY.payroll, limit, page, refetchData],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/payroll/?page=${page}&limit=${limit}&search=${searchQuery}${filterQuery} `,
      });
    },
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
        url: `api/v1/payroll/change-payment-method/${id}`,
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
    queryFn: () => get({ url: `api/v1/payroll/${id}` }),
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

export const useGenerateMonthlyPayroll = () =>
  useMutation({
    mutationFn: () =>
      post({
        url: "api/v1/payroll",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [PAYROLL_QUERY.payroll],
      });
      showSuccessMessage(response?.message);
      return response;
    },
    onError: (error) => {
      const errorMessage = getValue(error, "response.data.message");
      showSuccessMessage(errorMessage);
    },
  });
export const useGenerateSpecificMonthlyPayroll = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/payroll/generate",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [PAYROLL_QUERY.payroll],
      });
      showSuccessMessage(response?.message);
      return response;
    },
  });
export const useGenerateSpecificEmployeePayroll = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/payroll/generate-specific-employee",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [PAYROLL_QUERY.payroll],
      });
      showSuccessMessage(response?.message);
      return response;
    },
  });
