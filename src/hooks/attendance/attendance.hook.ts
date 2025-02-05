import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, postWithToken } from "../../api/client";
import { getValue } from "../../utils/object";
import { queryClient } from "../../main";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";

const ATTENDANCE_QUERY = {
  attendance: "attendance",
  employee: "employee",
};

export const useGetAllAttendance = ({
  page = 1,
  limit = 10,

  searchQuery = null as string | null,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [ATTENDANCE_QUERY.attendance, limit, page],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/attendance/?page=${page}&limit=${limit}&search=${searchQuery}${filterQuery}`,
      });
    },
  });

export const useGetSingleAttendanceDetails = (id: string) =>
  useQuery({
    queryKey: [ATTENDANCE_QUERY.attendance, id],
    queryFn: () => get({ url: `api/v1/attendance/${id}` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "job");
    },
  });

export const useCheckin = () =>
  useMutation({
    mutationFn: (body: object) =>
      postWithToken({
        url: "/api/v1/attendance/check-in",
        body,
      }),
  });

export const usePresentEmployee = () =>
  useMutation({
    mutationFn: (body: object) =>
      postWithToken({
        url: "api/v1/attendance/mark-specific-employee-present",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ATTENDANCE_QUERY.employee],
      });
      showSuccessMessage("Successfully Marked Present");
      return response;
    },
    onError: (error) => {
      showErrorMessage(getValue(error, "message"));
    },
  });
export const useAbsentEmployee = () =>
  useMutation({
    mutationFn: (body: object) =>
      postWithToken({
        url: "api/v1/attendance/mark-specific-employee-absent",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ATTENDANCE_QUERY.employee],
      });
      showSuccessMessage("Successfully Marked Absent");
      return response;
    },
    onError: (error) => {
      showErrorMessage(getValue(error, "message"));
    },
  });
export const useGetAllEmployeeAttendanceCalender = ({
  page = 1,
  limit = 10,
  refetchData = false,
  fromDate = "",
  search = "",
  client = null as string | null,
  workStation = null as string | null,
}) => {
  const filterParams: Record<string, string> = { fromDate: fromDate };

  // Add `client` and `workstation` only if they are not null
  if (client) {
    filterParams.client = client;
  }
  if (workStation) {
    filterParams.workStation = workStation;
  }

  const filterString = JSON.stringify(filterParams);

  return useQuery({
    queryKey: [ATTENDANCE_QUERY.employee, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/attendance/calendar/?page=${page}&limit=${limit}&filter=${filterString}&search=${search}`,
      }),
  });
};

export const useDeleteAttendance = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/attendance/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ATTENDANCE_QUERY.employee],
      });
      queryClient.invalidateQueries({
        queryKey: [ATTENDANCE_QUERY.attendance],
      });
      showSuccessMessage("Successfully Deleted");
      return response;
    },
    onError: (error) => {
      showErrorMessage(getValue(error, "message"));
    },
  });

export const useDeleteLeaveRequest = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/leave/request/${id}`,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [ATTENDANCE_QUERY.employee],
      });
      queryClient.invalidateQueries({
        queryKey: [ATTENDANCE_QUERY.attendance],
      });
      showSuccessMessage("Successfully Deleted");
    },
    onError: (error) => {
      showErrorMessage(getValue(error, "message"));
    },
  });
export const usePresentAllEmployee = () =>
  useMutation({
    mutationFn: (body: object) =>
      postWithToken({
        url: "api/v1/attendance/mark-all-employees-present",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ATTENDANCE_QUERY.employee],
      });
      showSuccessMessage("Successfully Marked Present");
      return response;
    },
    onError: (error) => {
      showErrorMessage(getValue(error, "message"));
    },
  });
