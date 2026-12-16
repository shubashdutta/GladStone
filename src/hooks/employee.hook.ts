import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";

export const EMPLOYEE_QUERY = {
  employee: "employee",
  calender: "calender",
  employeeStatus: "employeeStatus",
  workstation: "workstation",
  leave: "leave",
};

export const useGetAllEmployee = ({
  page = 1,
  limit = 100,
  refetchData = false,
  filter = null as Record<string, any> | null,
  searchQuery = "",
  enabled = true,
}) =>
  useQuery({
    queryKey: [EMPLOYEE_QUERY.employee, limit, page, refetchData, searchQuery],
    enabled,
    queryFn: () => {
      const filterQuery = filter
        ? `&filter=${encodeURIComponent(JSON.stringify(filter))}`
        : "";
      return get({
        url: `api/v1/employee/?page=${page}&limit=${limit}&search=${searchQuery}${filterQuery}`,
      });
    },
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
    queryFn: () => get({ url: `api/v1/employee/${id}` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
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

export const useGetEmployeeBasedOnWorkstation = (workstation: string) => {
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

export const useGetEmployeeBasedOnLeave = ({
  page = 1,
  limit = 10,
  search = "",
  filter = null as Record<string, any> | null,
}) => {
  return useQuery({
    queryKey: [EMPLOYEE_QUERY.leave],

    queryFn: () => {
      const filterQuery = filter
        ? `&filter=${encodeURIComponent(JSON.stringify(filter))}`
        : "";
      return get({
        url: `api/v1/employee/calculate-remaining-leave/?page=${page}&limit=${limit}&search=${search}${filterQuery}`,
      });
    },

    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
  });
};
