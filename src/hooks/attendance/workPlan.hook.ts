import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";
import { getValue } from "../../utils/object";

const WORK_PLAN_QUERY = {
  workPlan: "workPlan",
};

export const useGetAllWorkPlan = ({ page = 1, limit = 10, search = {} }) =>
  useQuery({
    queryKey: [WORK_PLAN_QUERY.workPlan, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/work-plan/?page=${page}&limit=${limit}&search=${JSON.stringify(
          search
        )}`,
      }),
  });

export const useAddWorkPlan = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: `api/v1/work-plan`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WORK_PLAN_QUERY.workPlan],
      });
      return response;
    },
  });

export const useUpdateWorkPlanDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/work-plan/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WORK_PLAN_QUERY.workPlan],
      });
      return response;
    },
  });

export const useGetSingleWorkPlanDetails = (id: string) =>
  useQuery({
    queryKey: [WORK_PLAN_QUERY.workPlan, id],
    queryFn: () => get({ url: `api/v1/role/${id}` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "role");
    },
  });

export const useDeleteWorkPlan = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) => {
      return deleteApi({
        url: `api/v1/work-plan/${id}`,
      });
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WORK_PLAN_QUERY.workPlan],
      });
      return response;
    },
  });
