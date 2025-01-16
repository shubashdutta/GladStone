import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";
import { getValue } from "../../utils/object";

const LEAVE_QUERY = {
  leave: "leave",
};

export const useGetAllLeaveRequest = ({
  page = 1,
  limit = 10,
  refetchData = false,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [LEAVE_QUERY.leave, limit, page, refetchData],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/leave/request/?page=${page}&limit=${limit}${filterQuery}`,
      });
    },
  });

export const useGetAllLeave = ({ page = 1, limit = 10, refetchData = false }) =>
  useQuery({
    queryKey: [LEAVE_QUERY.leave, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/leave/?page=${page}&limit=${limit}`,
      }),
  });

export const useGetAllLeaveHistory = ({
  page = 1,
  limit = 10,
  refetchData = false,
}) =>
  useQuery({
    queryKey: [LEAVE_QUERY.leave, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/leave/request/approved-rejected/?page=${page}&limit=${limit}`,
      }),
  });

export const useAddLeave = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/leave",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [LEAVE_QUERY.leave],
      });
      return response;
    },
  });

export const useUpdateLeaveDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/leave/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [LEAVE_QUERY.leave],
      });
      return response;
    },
  });

export const useUpdateLeaveStatus = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/leave/request/change-status/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [LEAVE_QUERY.leave],
      });
      return response;
    },
  });

export const useGetSingleLeaveDetails = (id: string) =>
  useQuery({
    queryKey: [LEAVE_QUERY.leave, id],
    queryFn: () => get({ url: `api/v1/leave/request/${id}` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "leaveRequest");
    },
  });

export const useDeleteLeave = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/leave/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [LEAVE_QUERY.leave],
      });
      return response;
    },
  });
