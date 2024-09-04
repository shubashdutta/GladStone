import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

const JOBS_QUERY = {
  job: "job",
};

export const useGetAllJobs = ({ page = 1, limit = 10, refetchData = false }) =>
  useQuery({
    queryKey: [JOBS_QUERY.job, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/job/?page=${page}&limit=${limit}}`,
      }),
  });

export const useAddJob = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/job",
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [JOBS_QUERY.job],
      });
      return response;
    },
  });

export const useUpdateJobDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/job/${id}`,
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [JOBS_QUERY.job],
      });
      return response;
    },
  });

export const useGetSingleJobDetails = (id: string) =>
  useQuery({
    queryKey: [JOBS_QUERY.job, id],
    queryFn: () => get({ url: `api/v1/job/${id}` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "job");
    },
  });

export const useDeleteJob = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/job/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [JOBS_QUERY.job],
      });
      return response;
    },
  });
export const useSearchAllJobs = ({ page = 1, limit = 10, search = "" }) =>
  useQuery({
    queryKey: [JOBS_QUERY.job, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/job/search/?page=${page}&limit=${limit}&search=${search}`,
      }),
  });
