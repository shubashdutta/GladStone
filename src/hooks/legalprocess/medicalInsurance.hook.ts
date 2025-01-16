import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";

const MEDICALINSURANCE_QUERY = {
  medicalInsurance: "medicalInsurance",
  medicalInsuranceDetails: "medicalInsuranceDetails",
};

export const useGetAllMedicalInsurance = ({
  page = 1,
  limit = 10,
  refetchData = false,
  search = null as string | null,
  filter = null as Record<string, any> | null,
}) =>
  useQuery({
    queryKey: [
      MEDICALINSURANCE_QUERY.medicalInsurance,
      limit,
      page,
      refetchData,
    ],
    queryFn: () => {
      const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
      return get({
        url: `api/v1/process/medical-insurance/?page=${page}&limit=${limit}&search=${search}${filterQuery}`,
      });
    },
  });

export const useAddMedicalInsurance = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/process/medical-insurance",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MEDICALINSURANCE_QUERY.medicalInsurance],
      });
      return response;
    },
  });

export const useGetSingleMedicalInsuranceDetails = (id: string) =>
  useQuery({
    queryKey: [MEDICALINSURANCE_QUERY.medicalInsuranceDetails, id],
    queryFn: () => get({ url: `api/v1/process/medical-insurance/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return response.medicalInsurance;
    },
  });
export const useUpdateMedicalInsuranceDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/process/medical-insurance/${id}/`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MEDICALINSURANCE_QUERY.medicalInsurance],
      });
      return response;
    },
  });

export const useUpdateMedicalInsuranceStatus = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/process/work-permit/change-status/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MEDICALINSURANCE_QUERY.medicalInsurance],
      });
      return response;
    },
  });
export const useDeleteMedicalInsurance = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/process/medical-insurance/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [MEDICALINSURANCE_QUERY.medicalInsurance],
      });
      return response;
    },
  });
