import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

const TASKS_QUERY = {
  task: "task",
};

export const useGetAllTasks = ({ page = 1, limit = 10, refetchData = false }) =>
  useQuery({
    queryKey: [TASKS_QUERY.task, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/task/?page=${page}&limit=${limit}`,
      }),
  });

export const useAddTask = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/task",
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [TASKS_QUERY.task],
      });
      return response;
    },
  });

export const useUpdateTaskDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/task/${id}`,
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [TASKS_QUERY.task],
      });
      return response;
    },
  });

export const useGetSingleTaskDetails = (id: string) =>
  useQuery({
    queryKey: [TASKS_QUERY.task, id],
    queryFn: () => get({ url: `api/v1/task/${id}` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "task");
    },
  });
export const useDeleteTask = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/task/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [TASKS_QUERY.task],
      });
      return response;
    },
  });

export const useUpdateTaskStatus = () =>
  useMutation({
    mutationFn: ({ id, body }: { id: string; body: object }) =>
      put({
        url: `api/v1/task/change-status/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [TASKS_QUERY.task],
      });
      return response;
    },
  });
