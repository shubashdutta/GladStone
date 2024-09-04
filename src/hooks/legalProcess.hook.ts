import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

const LEGAL_PROCESS_QUERY = {
  visa: "visa",
  workPermit: "workPermit",
  medicalInsurance: "medicalInsurance",
  medicalApproval: "medicalApproval",
};

export const useGetAllVisa = ({ page = 1, limit = 10, search = {} }) =>
  useQuery({
    queryKey: [LEGAL_PROCESS_QUERY.visa, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/visa/?page=${page}&limit=${limit}&search=${JSON.stringify(
          search
        )}`,
      }),
  });

export const useGetAllWorkPermit = ({ page = 1, limit = 10, search = {} }) =>
  useQuery({
    queryKey: [LEGAL_PROCESS_QUERY.workPermit, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/workPermit/?page=${page}&limit=${limit}&search=${JSON.stringify(
          search
        )}`,
      }),
  });

export const useGetAllMedicalInsurance = ({
  page = 1,
  limit = 10,
  search = {},
}) =>
  useQuery({
    queryKey: [LEGAL_PROCESS_QUERY.medicalInsurance, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/medicalInsurance/?page=${page}&limit=${limit}&search=${JSON.stringify(
          search
        )}`,
      }),
  });

export const useGetAllMedicalApproval = ({
  page = 1,
  limit = 10,
  search = {},
}) =>
  useQuery({
    queryKey: [LEGAL_PROCESS_QUERY.medicalApproval, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/medicalApproval/?page=${page}&limit=${limit}&search=${JSON.stringify(
          search
        )}`,
      }),
  });

export const useAddVisa = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/visa",
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [LEGAL_PROCESS_QUERY.visa],
      });
      return response;
    },
  });

export const useUpdateVisaDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/visa/${id}`,
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [LEGAL_PROCESS_QUERY.visa],
      });
      return response;
    },
  });

export const useGetSingleVisaDetails = (id: string) =>
  useQuery({
    queryKey: [LEGAL_PROCESS_QUERY.visa, id],
    queryFn: () => get({ url: `api/v1/process/visa-process/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "visaProcess");
    },
  });

export const useDeleteVisa = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/visa/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [LEGAL_PROCESS_QUERY.visa],
      });
      return response;
    },
  });
