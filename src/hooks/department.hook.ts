import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

const DEPARTMENT_QUERY = {
  department: "department",
};

export const useGetAllDepartments = ({
  page = 1,
  limit = 10,
  refetchData = false,
}) =>
  useQuery({
    queryKey: [DEPARTMENT_QUERY.department, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/department/?page=${page}&limit=${limit}`,
      }),
  });

export const useSearchAllDepartments = ({
  page = 1,
  limit = 10,
  search = "",
}) =>
  useQuery({
    queryKey: [DEPARTMENT_QUERY.department, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/department/search/?page=${page}&limit=${limit}&search=${search}`,
      }),
  });

export const useAddDepartment = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/department",
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [DEPARTMENT_QUERY.department],
      });
      return response;
    },
  });

export const useUpdateDepartmentDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/department/${id}`,
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [DEPARTMENT_QUERY.department],
      });
      return response;
    },
  });

export const useGetSingleDepartmentDetails = (id: string) =>
  useQuery({
    queryKey: [DEPARTMENT_QUERY.department, id],
    queryFn: () => get({ url: `api/v1/department/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "department");
    },
  });

export const useDeleteDepartment = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/department/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [DEPARTMENT_QUERY.department],
      });
      return response;
    },
  });
