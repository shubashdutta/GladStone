import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { getValue } from "../../utils/object";
import { queryClient } from "../../main";

const SUPERVISOR_QUERY = {
  supervisor: "supervisor",
};

export const useGetAllSupervisors = ({
  page = 1,
  limit = 10,

  searchQuery = null as string | null,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [SUPERVISOR_QUERY.supervisor, limit, page],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/supervisor/?page=${page}&limit=${limit}&serach=${searchQuery}${filterQuery}`,
      });
    },
  });

export const useAddSupervisor = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/supervisor",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SUPERVISOR_QUERY.supervisor],
      });
      return response;
    },
  });

export const useUpdateSupervisorDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/supervisor/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SUPERVISOR_QUERY.supervisor],
      });
      return response;
    },
  });

export const useGetSingleSupervisorDetails = (id: string) =>
  useQuery({
    queryKey: [SUPERVISOR_QUERY.supervisor, id],
    queryFn: () => get({ url: `api/v1/supervisor/${id}/` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "supervisor");
    },
  });

export const useDeleteSupervisor = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/supervisor/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SUPERVISOR_QUERY.supervisor],
      });
      return response;
    },
  });
