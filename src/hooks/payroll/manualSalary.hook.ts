import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "../../main";
import { deleteApi, get, post, put } from "../../api/client";
import { getValue } from "../../utils/object";
import { ADVANCE_SALARY_QUERY } from "./advanceSalary.hook";

const MANUAL_SALARY_QUERY = {
  manual: "manual",
};

export const useGetAllManualSalary = ({ page = 1, limit = 10 }) =>
  useQuery({
    queryKey: [MANUAL_SALARY_QUERY.manual, limit, page],
    queryFn: () =>
      get({
        url: `api/v1/advance-salary/manual/?page=${page}&limit=${limit}`,
      }),
  });

export const useAddManualSalary = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/advance-salary/manual",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MANUAL_SALARY_QUERY.manual],
      });
      queryClient.invalidateQueries({
        queryKey: [ADVANCE_SALARY_QUERY.salary],
      });
      return response;
    },
  });

export const useUpdateManualSalary = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/advance-salary/manual/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MANUAL_SALARY_QUERY.manual],
      });
      return response;
    },
  });

export const useGetSingleManualSalaryDetails = (id: string) =>
  useQuery({
    queryKey: [MANUAL_SALARY_QUERY.manual, id],
    queryFn: () => get({ url: `api/v1/advance-salary/manual/${id}/` }),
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
        url: `api/v1/advance-salary/manual/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MANUAL_SALARY_QUERY.manual],
      });
      return response;
    },
  });
