import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type GetSettlementListParams,
  SettlementServices,
  type CreateSettlementPayload,
  UpdateSettlementParams,
} from "@/service/settlements.service";

export const useCreateSettlement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateSettlementPayload) =>
      SettlementServices.makeSettlements(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settlements"] });
    },
  });
};

export const useGetSettlementList = (params: GetSettlementListParams = {}) => {
  return useQuery({
    queryKey: ["settlements", params],
    queryFn: () => SettlementServices.getSettlementList(params),
  });
};

export const useUpdateSettlement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: UpdateSettlementParams) =>
      SettlementServices.updateSettlement({ id, body }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settlements"] });
    },
  });
};

// In usesettlement.hook.ts
export const useApproveSettlement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => SettlementServices.approveSettlement(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settlements"] });
    },
  });
};

export const usePaySettlement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => SettlementServices.paySettlement(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settlements"] });
    },
  });
};

export const useDeleteSettlement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => SettlementServices.deleteSettlement(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settlements"] });
    },
  });
};
