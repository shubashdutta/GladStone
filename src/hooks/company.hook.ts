import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../api/client";
import { queryClient } from "../main";
import { getValue } from "../utils/object";

const COMPANY_QUERY = {
  company: "company",
  branch: "branch",
};

export const useGetAllCompany = ({
  page = 1,
  limit = 10,
  refetchData = false,
  enabled = true,
}) =>
  useQuery({
    enabled,
    queryKey: [COMPANY_QUERY.company, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/company/?page=${page}&limit=${limit}`,
      }),
  });

export const useGetSpecificCompanyBranch = ({
  id,
  page = 1,
  limit = 10,
  search = {},
}: {
  id: string;
  page: number;
  limit: number;
  search: any;
}) =>
  useQuery({
    queryKey: [COMPANY_QUERY.branch, id, limit, page, search],
    queryFn: () =>
      get({
        url: `api/v1/company/branch/specific-company/${id}/?page=${page}&limit=${limit}&search=${JSON.stringify(
          search
        )}`,
      }),
  });

export const useGetAllCompanyBranch = ({
  page = 1,
  limit = 10,
  refetchData = false,
}: {
  page: number;
  limit: number;
  refetchData: boolean;
}) =>
  useQuery({
    queryKey: [COMPANY_QUERY.branch, limit, page, refetchData],
    queryFn: () =>
      get({
        url: `api/v1/company/branch/?page=${page}&limit=${limit}`,
      }),
  });


export const useAddCompany = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/company",
        body,
        contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [COMPANY_QUERY.company],
      });
      return response;
    },
  });

export const useAddCompanyBranch = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/company/branch",
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [COMPANY_QUERY.branch],
      });
      return response;
    },
  });

export const useUpdateCompanyDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/company/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [COMPANY_QUERY.company],
      });
      return response;
    },
  });

export const useUpdateCompanyBranch = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/company/branch/${id}`,
        body,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [COMPANY_QUERY.branch],
      });
      return response;
    },
  });

export const useGetSingleCompanyDetails = (id: string) =>
  useQuery({
    queryKey: [COMPANY_QUERY.company, id],
    queryFn: () => get({ url: `api/v1/company/${id}/` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "company");
    },
  });

export const useGetSingleCompanyBranchDetails = (id: string) =>
  useQuery({
    queryKey: [COMPANY_QUERY.branch, id],
    queryFn: () => get({ url: `api/v1/company/branch/${id}` }),
    refetchOnWindowFocus: false,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "companyBranch");
    },
  });

export const useDeleteCompany = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/company/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [COMPANY_QUERY.company],
      });
      return response;
    },
  });

export const useDeleteCompanyBranch = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/company/branch/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [COMPANY_QUERY.branch],
      });
      return response;
    },
  });
