import { useMutation, useQuery } from "@tanstack/react-query";
import { get, postWithToken } from "../../api/client";
import { getValue } from "../../utils/object";
import { showErrorMessage } from "../../utils/toast";

const ATTENDANCE_QUERY = {
  attendance: "attendance",
  employee: "employee",
};

export const useGetAllAttendance = ({
  page = 1,
  limit = 10,
  refetchData = false,
}) =>
  useQuery({
    queryKey: [ATTENDANCE_QUERY.attendance, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/attendance/?page=${page}&limit=${limit}`,
      }),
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
        url: "api/v1/attendance/mark-employee-present",
        body,
      }),
    onError: (error) => {
      showErrorMessage(getValue(error, "message"));
    },
  });
export const useAbsentEmployee = () =>
  useMutation({
    mutationFn: (body: object) =>
      postWithToken({
        url: "api/v1/attendance/mark-employee-absent",
        body,
      }),
  });
export const useGetAllEmployeeAttendanceCalender = ({
  page = 1,
  limit = 10,
  refetchData = false,
}) =>
  useQuery({
    queryKey: [ATTENDANCE_QUERY.employee, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/attendance/calendar/?page=${page}&limit=${limit}`,
      }),
  });
