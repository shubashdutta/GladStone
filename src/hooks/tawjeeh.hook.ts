import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

const TAWJEEH_QUERY = {
  tawjeeh: "tawjeeh",
};

export const useGetAllTawjeehs = ({
  page = 1,
  limit = 10,
  refetchData = false,
}) =>
  useQuery({
    queryKey: [TAWJEEH_QUERY.tawjeeh, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/tawjeeh/?page=${page}&limit=${limit}`,
      }),
  });


export const useAddTawjeeh = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/tawjeeh",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [TAWJEEH_QUERY.tawjeeh],
      });
      return response;
    },
  });

export const useUpdateTawjeehDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/tawjeeh/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [TAWJEEH_QUERY.tawjeeh],
      });
      return response;
    },
  });

export const useGetSingleTawjeehDetails = (id: string) =>
  useQuery({
    queryKey: [TAWJEEH_QUERY.tawjeeh, id],
    queryFn: () => get({ url: `api/v1/tawjeeh/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "tawjeeh");
    },
  });

export const useDeleteTawjeeh = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/tawjeeh/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [TAWJEEH_QUERY.tawjeeh],
      });
      return response;
    },
  });
