import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";

const VISAPROCESS_QUERY = {
  visaProcess: "visaProcess",
};

export const useGetAllVisaProcess = ({
  page = 1,
  limit = 10,
  refetchData = false,
  searchQuery = null as string | null,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [VISAPROCESS_QUERY.visaProcess, limit, page, refetchData],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/process/visa-process/?page=${page}&limit=${limit}&Search=${searchQuery}${filterQuery}`,
      });
    },
  });

export const useAddVisaProcess = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/process/visa-process",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [VISAPROCESS_QUERY.visaProcess],
      });
      return response;
    },
  });

export const useGetSingleVisaProcessDetails = (id: string) =>
  useQuery({
    queryKey: [VISAPROCESS_QUERY.visaProcess, id],
    queryFn: () => get({ url: `api/v1/process/visa-process/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return response.visaProcess;
    },
  });

export const useUpdateVisaProcessDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/process/visa-process/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [VISAPROCESS_QUERY.visaProcess],
      });
      return response;
    },
  });

export const useUpdateVisaStatus = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/process/visa-process/change-status/${id}`,
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [VISAPROCESS_QUERY.visaProcess],
      });
      return response;
    },
  });
export const useDeleteVisaProcess = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/process/visa-process/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [VISAPROCESS_QUERY.visaProcess],
      });
      return response;
    },
  });
