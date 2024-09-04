import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

const STAFF_QUERY = {
  staff: "staff",
};

export const useGetAllStaff = ({ page = 1, limit = 10, refetchData = false }) =>
  useQuery({
    queryKey: [STAFF_QUERY.staff, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/staff/?page=${page}&limit=${limit}`,
      }),
  });

export const useAddStaff = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/staff",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [STAFF_QUERY.staff],
      });
      return response;
    },
  });

export const useUpdateStafftDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/staff/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [STAFF_QUERY.staff],
      });
      return response;
    },
  });

export const useGetSingleStaffDetails = (id: string) =>
  useQuery({
    queryKey: [STAFF_QUERY.staff, id],
    queryFn: () => get({ url: `api/v1/staff/${id}/` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "staff");
    },
  });

export const useDeleteStaff = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/staff/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [STAFF_QUERY.staff],
      });
      return response;
    },
  });
