import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";

/* import { getValue } from "../../utils/object"; */

const WORKPERMITPROCESS_QUERY = {
  workPermitProcess: "workPermitProcess",
};

export const useGetAllworkPermitProcess = ({
  page = 1,
  limit = 10,
  refetchData = false,
  search = null as string | null,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [
      WORKPERMITPROCESS_QUERY.workPermitProcess,
      limit,
      page,

      refetchData,
    ],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/process/work-permit/?page=${page}&limit=${limit}${filterQuery}&search=${search}`,
      });
    },
  });

export const useAddworkPermitProcess = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/process/work-permit",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WORKPERMITPROCESS_QUERY.workPermitProcess],
      });
      return response;
    },
  });

export const useGetSingleworkPermitProcessDetails = (id: string) =>
  useQuery({
    queryKey: [WORKPERMITPROCESS_QUERY.workPermitProcess, id],
    queryFn: () => get({ url: `api/v1/process/work-permit/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return response.workPermit;
    },
  });
export const useUpdateworkPermitProcessDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/process/work-permit/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WORKPERMITPROCESS_QUERY.workPermitProcess],
      });
      return response;
    },
  });

export const useUpdateWorkPermitStatus = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/process/work-permit/change-status/${id}`,
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WORKPERMITPROCESS_QUERY.workPermitProcess],
      });
      return response;
    },
  });
export const useDeleteworkPermitProcess = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/process/work-permit/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WORKPERMITPROCESS_QUERY.workPermitProcess],
      });
      return response;
    },
  });
