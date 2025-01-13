import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

const WORKSTATION_QUERY = {
  workstation: "workstation",
  workstationemployee: "workstationemployee",
  workstationclient: "workstationclient",
};

export const useGetAllWorkstation = ({
  page = 1,
  limit = 10,
  refetchData = false,
}) =>
  useQuery({
    queryKey: [WORKSTATION_QUERY.workstation, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/workstation/?page=${page}&limit=${limit}`,
      }),
  });
export const useGetAllWorkstationWithEmployee = ({
  page = 1,
  limit = 10,
  refetchData = false,
  filter = null as string | null,
}) =>
  useQuery({
    queryKey: [
      WORKSTATION_QUERY.workstationemployee,
      limit,
      page,
      refetchData,
      filter,
    ],
    queryFn: () => {
      // Conditionally add the filter to the query if it is provided
      const filterQuery = filter ? `&filter=${encodeURIComponent(filter)}` : "";
      const url = `api/v1/workstation/employee-data?limit=${limit}&page=${page}${filterQuery}`;

      return get({ url });
    },
  });
export const useAddWorkstation = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/workstation",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WORKSTATION_QUERY.workstation],
      });
      return response;
    },
  });

export const useUpdateWorkstationDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/workstation/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WORKSTATION_QUERY.workstation],
      });
      return response;
    },
  });

export const useGetSingleWorkstationDetails = (id: string) =>
  useQuery({
    queryKey: [WORKSTATION_QUERY.workstation, id],
    queryFn: () => get({ url: `api/v1/workstation/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "workstation");
    },
  });

export const useDeleteWorkstation = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/workstation/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WORKSTATION_QUERY.workstation],
      });
      return response;
    },
  });

export const useGetAllWorkstationWithClient = ({
  page = 1,
  limit = 100,
  filter = null as string | null,
  searchQuery = "",
}) => {
  return useQuery({
    queryKey: [WORKSTATION_QUERY.workstationclient],
    queryFn: () => {
      const filterQuery = filter ? `{"client":"${filter}"}` : "";

      const url = `api/v1/workstation/employee-count?limit=${limit}&page=${page}&search=${searchQuery}${
        filterQuery ? `&filter=${encodeURIComponent(filterQuery)}` : ""
      }`;

      return get({ url });
    },
  });
};
