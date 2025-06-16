import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";
import { WORKSTATION_QUERY } from "../workstation.hook";

const FINE_QUERY = {
  fine: "fine",
  fineDetails: "fineDetails",
};

export const useGetAllFine = ({
  page = 1,
  limit = 10,
  refetchData = false,
  searchQuery = null as string | null,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [FINE_QUERY.fine, limit, page, refetchData, searchQuery],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/fine/?page=${page}&limit=${limit}&search=${searchQuery}${filterQuery}`,
      });
    },
  });

export const useAddFine = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/fine",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [FINE_QUERY.fine],
      });
      return response;
    },
  });

export const useUpdateFineDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/fine/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [FINE_QUERY.fine] });
      queryClient.invalidateQueries({ queryKey: [FINE_QUERY.fineDetails] });
      queryClient.invalidateQueries({
        queryKey: [WORKSTATION_QUERY.workstationemployee],
      });
      return response;
    },
  });

export const useGetSingleFineDetails = (id: string) =>
  useQuery({
    queryKey: [FINE_QUERY.fineDetails, id],
    queryFn: () => get({ url: `api/v1/fine/${id}/` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
  });

export const useDeleteFine = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/fine/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [FINE_QUERY.fine],
      });
      return response;
    },
  });
