import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, post, put } from "../../api/client";
import { queryClient } from "../../main";
import { getValue } from "../../utils/object";

const VENDOR_QUERY = {
  vendor: "vendor",
};

export const useGetAllVendor = ({
  page,
  limit,
  refetchData = false,
}: {
  page?: number;
  limit?: number;
  refetchData?: boolean;
} = {}) =>
  useQuery({
    queryKey: [VENDOR_QUERY.vendor, limit, page, refetchData],
    queryFn: () =>
      get({
        url: "api/v1/vendor/",
        params: { page, limit },
      }),
  });

export const useAddVendor = () =>
  useMutation({
    mutationFn: (body: object) =>
      post({
        url: "api/v1/vendor",
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [VENDOR_QUERY.vendor],
      });
      return response;
    },
  });

export const useUpdateVendorDetails = () =>
  useMutation({
    mutationFn: ({ body, id }: { body: object; id: string }) =>
      put({
        url: `api/v1/vendor/${id}`,
        body,
        // contentType: "multipart/form-data",
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [VENDOR_QUERY.vendor],
      });
      return response;
    },
  });

export const useGetSingleVendorDetails = (id: string) =>
  useQuery({
    queryKey: [VENDOR_QUERY.vendor, id],
    queryFn: () => get({ url: `api/v1/vendor/${id}/` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
    select: (response) => {
      return getValue(response, "vendor");
    },
  });

export const useDeleteVendor = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/vendor/${id}`,
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [VENDOR_QUERY.vendor],
      });
      return response;
    },
  });
