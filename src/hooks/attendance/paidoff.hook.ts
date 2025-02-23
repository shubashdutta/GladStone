import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteApi, get, postWithToken } from "../../api/client";
import { getValue } from "../../utils/object";
import { queryClient } from "../../main";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";

const PAID_OFF_QUERY = {
  paidOff: "paid-off",
};

export const useGetAllPaidOff = ({
  page = 1,
  limit = 10,
  searchQuery = null as string | null,
  filter = null as Record<string, any> | null,
}) => {
  const filterQuery = filter ? `&filter=${JSON.stringify(filter)}` : "";
  return useQuery({
    queryKey: [PAID_OFF_QUERY.paidOff, limit, page],
    queryFn: () =>
      get({
        url: `api/v1/paid-off/?page=${page}&limit=${limit}${filterQuery}&search=${searchQuery}`,
      }),
  });
};

export const useGetSinglePaidOff = (id: string) =>
  useQuery({
    queryKey: [PAID_OFF_QUERY.paidOff, id],
    queryFn: () => get({ url: `api/v1/paid-off/${id}` }),
    refetchOnWindowFocus: true,
    staleTime: 5000,
    retry: 3,
  });

export const useCreatePaidOff = () =>
  useMutation({
    mutationFn: (body: object) =>
      postWithToken({
        url: "api/v1/paid-off",
        body,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PAID_OFF_QUERY.paidOff] });
      queryClient.invalidateQueries({ queryKey: ["attendance"] });
      queryClient.invalidateQueries({ queryKey: ["employee"] });
      showSuccessMessage("Successfully Created Paid Off Record");
    },
    onError: (error) => {
      showErrorMessage(getValue(error, "message"));
    },
  });

export const useUpdatePaidOff = () =>
  useMutation({
    mutationFn: ({ id, body }: { id: string; body: object }) =>
      postWithToken({
        url: `api/v1/paid-off/${id}`,
        body,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PAID_OFF_QUERY.paidOff] });
      showSuccessMessage("Successfully Updated Paid Off Record");
    },
    onError: (error) => {
      showErrorMessage(getValue(error, "message"));
    },
  });

export const useDeletePaidOff = () =>
  useMutation({
    mutationFn: ({ id }: { id: string }) =>
      deleteApi({
        url: `api/v1/paid-off/${id}`,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["paid-off"] });
      queryClient.invalidateQueries({ queryKey: ["attendance"] });
      queryClient.invalidateQueries({ queryKey: ["employee"] });
      showSuccessMessage("Successfully Deleted Paid Off Record");
    },
    onError: (error) => {
      showErrorMessage(getValue(error, "message"));
    },
  });
