import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";

const SHIFT_CHANGE_QUERY = {
  request: "shiftChangeRequest",
};

export const useRequestShiftChange = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/shift/change",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SHIFT_CHANGE_QUERY.request],
      });
      return response;
    },
  });

export const useUpdateShiftChangeRequestStatus = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/shift/change/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SHIFT_CHANGE_QUERY.request],
      });
      return response;
    },
  });

export const useGetAllShiftChangeRequests = ({
  page = 1,
  limit = 10,
  search = "",
}) =>
  useQuery({
    queryKey: [SHIFT_CHANGE_QUERY.request, limit, page, search],

    queryFn: () =>
      get({
        url: `api/v1/shift/change/search/?page=${page}&limit=${limit}&search=${search}}`,
      }),
  });

export const useDeleteShiftChangeRequest = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/shift/change/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SHIFT_CHANGE_QUERY.request],
      });
      return response;
    },
  });
