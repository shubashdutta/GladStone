import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

const ROLES_QUERY = {
  role: "role",
};

export const useGetAllRoles = ({ page = 1, limit = 10, search = {} }) =>
  useQuery({
    queryKey: [ROLES_QUERY.role, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/role/?page=${page}&limit=${limit}&search=${JSON.stringify(
          search
        )}`,
      }),
  });

export const useAddRoles = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/role",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ROLES_QUERY.role],
      });
      return response;
    },
  });

export const useUpdateRolesDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/role/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ROLES_QUERY.role],
      });
      return response;
    },
  });

export const useGetSingleRolesDetails = (id: string) =>
  useQuery({
    queryKey: [ROLES_QUERY.role, id],
    queryFn: () => get({ url: `api/v1/role/${id}` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "role");
    },
  });

export const useDeleteRoles = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/role/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ROLES_QUERY.role],
      });
      return response;
    },
  });
