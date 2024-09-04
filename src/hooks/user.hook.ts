import { useQuery } from "@tanstack/react-query";
import { get } from "../api/client";

const TASKS_QUERY = {
  user: "user",
};

export const useGetAllProfile = () =>
  useQuery({
    queryKey: [TASKS_QUERY.user],
    queryFn: () =>
      get({
        url: `api/v1/user/profile`,
      }),
  });
