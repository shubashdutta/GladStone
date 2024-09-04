import { useQuery } from "@tanstack/react-query";
import { get } from "../api/client";

const DASHBOARD_QUERY = {
  dashboard: "dashboard",
  reminder: "reminder",
};

export const useGetDashboardDetails = () =>
  useQuery({
    queryKey: [DASHBOARD_QUERY.dashboard],
    queryFn: () =>
      get({
        url: `api/v1/analytics/dashboard`,
      }),
  });

export const useGetReminderDetails = () =>
  useQuery({
    queryKey: [DASHBOARD_QUERY.reminder],
    queryFn: () =>
      get({
        url: `api/v1/reminders`,
      }),
  });
