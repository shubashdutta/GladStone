import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { VendorPaymentService } from "@/service/venderPayment.service";
import type { CreateVendorPaymentPayload } from "@/service/venderPayment.service";

export const useGetVendorPayments = () =>
  useQuery({
    queryKey: ["vendor-payments"],
    queryFn: VendorPaymentService.getVemdorPayment,
  });

export const useGetVendorPaymentById = (id: string) =>
  useQuery({
    queryKey: ["vendor-payment", id],
    queryFn: () => VendorPaymentService.getById(id),
    enabled: Boolean(id),
  });

export const useCreateVendorPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: VendorPaymentService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor-payments"] });
    },
  });
};

export const useUpdateVendorPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: CreateVendorPaymentPayload }) =>
      VendorPaymentService.update(id, payload),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["vendor-payments"] });
      queryClient.invalidateQueries({ queryKey: ["vendor-payment", id] });
    },
  });
};

export const useDeleteVendorPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: VendorPaymentService.delete,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["vendor-payments"] });
      queryClient.invalidateQueries({ queryKey: ["vendor-payment", id] });
    },
  });
};
