import { useMutation, useQuery } from "@tanstack/react-query";
import { get, post } from "../api/client";
import { queryClient } from "../main";

const NOTIFICATION = {
  notification: "notification",
};

export const useGetAllNotification = () =>
  useQuery({
    queryKey: [NOTIFICATION.notification],
    queryFn: () => get({ url: "api/v1/notifications/" }),
  });

export const useMarkAsRead = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/notifications/update",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [NOTIFICATION.notification],
      });
      return response;
    },
  });
