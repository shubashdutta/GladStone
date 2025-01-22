import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";
import { getValue } from "../../utils/object";

const SHIFT_QUERY = {
  shift: "shift",
  assign: "assign",
};

export const useGetAllShift = ({ page = 1, limit = 10, refetchData = false }) =>
  useQuery({
    queryKey: [SHIFT_QUERY.shift, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/shift/?page=${page}&limit=${limit}`,
      }),
  });

export const useSearchAllShifts = ({ page = 1, limit = 10, search = "" }) =>
  useQuery({
    queryKey: [SHIFT_QUERY.shift, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/shift/search/?page=${page}&limit=${limit}&search=${search}`,
      }),
  });

export const useGetAllAssignShift = ({ page = 1, limit = 10, search = {} }) =>
  useQuery({
    queryKey: [SHIFT_QUERY.assign, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/shift/assign/?page=${page}&limit=${limit}&search=${JSON.stringify(
          search
        )}`,
      }),
  });

export const useAddShift = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/shift",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SHIFT_QUERY.shift],
      });
      return response;
    },
  });

export const useAddAssignShift = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/shift/assign",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SHIFT_QUERY.assign],
      });
      return response;
    },
  });

export const useUpdateShiftDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/shift/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SHIFT_QUERY.shift],
      });
      return response;
    },
  });

export const useUpdateAssignShiftDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/shift/assign/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SHIFT_QUERY.assign],
      });
      return response;
    },
  });

export const useGetSingleShiftDetails = (id: string) =>
  useQuery({
    queryKey: [SHIFT_QUERY.shift, id],
    queryFn: () => get({ url: `api/v1/shift/${id}/` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "shift");
    },
  });

export const useGetSingleAssignShiftDetails = (id: string) =>
  useQuery({
    queryKey: [SHIFT_QUERY.assign, id],
    queryFn: () => get({ url: `api/v1/shift/assign/${id}/` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "assignShift");
    },
  });

export const useDeleteShift = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/shift/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SHIFT_QUERY.shift],
      });
      return response;
    },
  });

export const useDeleteAssignShift = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/shift/assign/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SHIFT_QUERY.assign],
      });
      return response;
    },
  });
