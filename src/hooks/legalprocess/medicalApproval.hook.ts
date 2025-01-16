import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";

const MEDICALAPPROVAL_QUERY = {
  medicalApproval: "medicalApproval",
  medicalApprovalDetails: "medicalApprovalDetails",
};

export const useGetAllMedicalApproval = ({
  page = 1,
  limit = 10,
  refetchData = false,
  search = null as string | null,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [MEDICALAPPROVAL_QUERY.medicalApproval, limit, page, refetchData],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/process/medical-approval/?page=${page}&limit=${limit}${filterQuery}&search=${search}`,
      });
    },
  });

export const useAddMedicalApproval = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/process/medical-approval",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MEDICALAPPROVAL_QUERY.medicalApproval],
      });
      return response;
    },
  });

export const useGetSingleMedicalApprovalDetails = (id: string) =>
  useQuery({
    queryKey: [MEDICALAPPROVAL_QUERY.medicalApprovalDetails, id],
    queryFn: () => get({ url: `api/v1/process/medical-approval/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return response.medicalApproval;
    },
  });

export const useUpdateMedicalApprovalDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/process/medical-approval/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MEDICALAPPROVAL_QUERY.medicalApproval],
      });
      return response;
    },
  });

export const useUpdateMedicalApprovalStatus = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/process/medical-approval/change-status/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MEDICALAPPROVAL_QUERY.medicalApproval],
      });
      return response;
    },
  });
export const useDeleteMedicalApproval = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/process/medical-approval/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MEDICALAPPROVAL_QUERY.medicalApproval],
      });
      return response;
    },
  });
