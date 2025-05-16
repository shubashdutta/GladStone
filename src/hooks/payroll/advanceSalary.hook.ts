import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "../../main";
import { deleteApi, get, post, put } from "../../api/client";
import { getValue } from "../../utils/object";

export const ADVANCE_SALARY_QUERY = {
  salary: "salary",
  payroll: "payroll",
  approve: "approve",
};

export const useGetAllAdvanceSalary = ({
  page = 1,
  limit = 10,
  refetchData = true,
}) =>
  useQuery({
    queryKey: [ADVANCE_SALARY_QUERY.salary],
    queryFn: () =>
      get({
        url: `api/v1/advance-salary/?page=${page}&limit=${limit}`,
      }),
    refetchOnMount: refetchData,
  });

export const useGetAllApprovedAndRejectedAdvanceSalary = ({
  page = 1,
  limit = 10,
  refetchData = false,
}) =>
  useQuery({
    queryKey: [ADVANCE_SALARY_QUERY.approve, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/advance-salary/approved-rejected
/?page=${page}&limit=${limit}`,
      }),
  });

export const useAddAdvanceSalary = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/advance-salary",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ADVANCE_SALARY_QUERY.salary],
      });
      return response;
    },
  });

export const useUpdateAdvanceSalaryStatus = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/advance-salary/change-status/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ADVANCE_SALARY_QUERY.salary],
      });
      return response;
    },
  });

export const useGetSingleAdvanceSalaryDetails = (id: string) =>
  useQuery({
    queryKey: [ADVANCE_SALARY_QUERY.salary, id],
    queryFn: () => get({ url: `api/v1/advance-salary/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "salary");
    },
  });

export const useDeleteAdvanceSalary = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/advance-salary/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ADVANCE_SALARY_QUERY.salary],
      });
      return response;
    },
  });
