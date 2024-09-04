import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";

const SETTINGS_QUERY = {
  settings: "settings",
};

export const useGetSettings = () =>
  useQuery({
    queryKey: [SETTINGS_QUERY.settings],
    queryFn: () =>
      get({
        url: `api/v1/setting`,
      }),
    select: (response) => {
      return response.setting;
    },
  });

export const useSaveSettings = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/setting",
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SETTINGS_QUERY.settings],
      });
      return response;
    },
  });

export const useUpdateSettingsDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/setting/${id}`,
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SETTINGS_QUERY.settings],
      });
      return response;
    },
  });

export const useDeleteSettings = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/setting/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [SETTINGS_QUERY.settings],
      });
      return response;
    },
  });
