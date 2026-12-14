import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

const CLIENT_QUERY = {
  client: "client",
  branch: "branch",
  clientEmployee: "clientEmployee",
};

export const useGetAllClient = ({
  page = 1,
  limit = 10,
  refetchData = false,
  enabled = true,
}) =>
  useQuery({
    enabled,
    queryKey: [CLIENT_QUERY.client, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/client/?page=${page}&limit=${limit}`,
      }),
  });

export const useGetAllClientBranch = ({
  page = 1,
  limit = 10,
  refetchData = false,
}: {
  page: number;
  limit: number;
  refetchData: boolean;
}) =>
  useQuery({
    queryKey: [CLIENT_QUERY.branch, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/client/branch/?page=${page}&limit=${limit}`,
      }),
  });

export const useGetSpecificClientBranch = ({
  id,
  page = 1,
  limit = 10,
  search = {},
}: {
  id: string;
  page: number;
  limit: number;
  search: any;
}) =>
  useQuery({
    queryKey: [CLIENT_QUERY.branch, id, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/client/branch/specific-client/${id}/?page=${page}&limit=${limit}&search=${JSON.stringify(
          search
        )}`,
      }),
  });

export const useAddClient = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/client",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [CLIENT_QUERY.client],
      });
      return response;
    },
  });

export const useAddClientBranch = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/client/branch",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [CLIENT_QUERY.branch],
      });
      return response;
    },
  });

export const useUpdateClientDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/client/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [CLIENT_QUERY.client],
      });
      return response;
    },
  });

export const useUpdateClientBranchDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/client/branch/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [CLIENT_QUERY.branch],
      });
      return response;
    },
  });

export const useGetSingleClientDetails = (id: string) =>
  useQuery({
    queryKey: [CLIENT_QUERY.client, id],
    queryFn: () => get({ url: `api/v1/client/${id}/` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "client");
    },
  });

export const useGetSingleClientBranchDetails = (id: string) =>
  useQuery({
    queryKey: [CLIENT_QUERY.branch, id],
    queryFn: () => get({ url: `api/v1/client/branch/${id}` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "clientBranch");
    },
  });

export const useDeleteClient = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/client/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [CLIENT_QUERY.client],
      });
      return response;
    },
  });

export const useDeleteClientBranch = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/client/branch/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [CLIENT_QUERY.branch],
      });
      return response;
    },
  });

export const useGetAllClientEmployee = ({
  id,
  page = 1,
  limit = 100,
}: {
  id: string;
  page: number;
  limit: number;
}) => {
  return useQuery({
    queryKey: [CLIENT_QUERY.clientEmployee, id],
    queryFn: () =>
      get({
        url: `api/v1/employee/based-on-client/?page=${page}&limit=${limit}&client=${id}`,
      }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
  });
};
