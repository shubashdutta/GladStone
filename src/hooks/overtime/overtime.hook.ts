import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";

const OVERTIME_QUERY = {
  overtime: "overtime",
};

export const useGetAllOvertime = ({
  page = 1,
  limit = 10,
  refetchData = false,
  search = null as string | null,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [OVERTIME_QUERY.overtime, limit, page, refetchData],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/overtime/?page=${page}&limit=${limit}&search=${search}${filterQuery}`,
      });
    },
  });

export const useAddOvertime = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/overtime",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [OVERTIME_QUERY.overtime],
      });
      return response;
    },
  });

export const useUpdateOvertimeDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/overtime/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [OVERTIME_QUERY.overtime],
      });
      return response;
    },
  });

export const useGetSingleOvertimeDetails = (id: string) =>
  useQuery({
    queryKey: [OVERTIME_QUERY.overtime, id],
    queryFn: () => get({ url: `api/v1/overtime/${id}/` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
  });

export const useDeleteOvertime = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/overtime/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [OVERTIME_QUERY.overtime],
      });
      return response;
    },
  });
