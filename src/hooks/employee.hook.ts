import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

export const EMPLOYEE_QUERY = {
  employee: "employee",
  calender: "calender",
  employeeStatus: "employeeStatus",
  workstation: "workstation",
};

export const useGetAllEmployee = ({
  page = 1,
  limit = 10,
  refetchData = false,
}) =>
  useQuery({
    queryKey: [EMPLOYEE_QUERY.employee, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/employee/?page=${page}&limit=${limit}`,
      }),
  });

export const useAddEmployee = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/employee",
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [EMPLOYEE_QUERY.employee],
      });
      return response;
    },
  });

export const useUpdateEmployeeDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/employee/${id}`,
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [EMPLOYEE_QUERY.employee],
      });
      return response;
    },
  });

export const useGetSingleEmployeeDetails = (id: string) =>
  useQuery({
    queryKey: [EMPLOYEE_QUERY.employee, id],
    queryFn: () => get({ url: `api/v1/employee/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "employee");
    },
  });

export const useDeleteEmployee = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/employee/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [EMPLOYEE_QUERY.employee],
      });
      return response;
    },
  });

export const useGetEmployeeDetaisStatus = (status: boolean) => {
  return useQuery({
    queryKey: [EMPLOYEE_QUERY.employeeStatus, status],
    queryFn: () =>
      get({
        url: `api/v1/employee/based-on-status?isActive=${status}`,
      }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
  });
};

export const useGetEmployeeBasedOnWorkstation = (workstation: boolean) => {
  return useQuery({
    queryKey: [EMPLOYEE_QUERY.workstation],
    queryFn: () =>
      get({
        url: `api/v1/employee/based-on-workstation?workStation=${workstation}`,
      }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
  });
};
