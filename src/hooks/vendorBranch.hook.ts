// // import {
// //   CreateVendorBranchPayload,
// //   VendorBranchService,
// // } from "@/service/vendorBranch.service";
// // import { useMutation, useQueryClient } from "@tanstack/react-query";

// // export const useCreateVendorBranch = () => {
// //   const queryClient = useQueryClient();

// //   return useMutation({
// //     mutationFn: (payload: CreateVendorBranchPayload) =>
// //       VendorBranchService.createVendorBranch(payload),
// //     onSuccess: () => {
// //       queryClient.invalidateQueries({ queryKey: ["vendor-branches"] });
// //     },
// //   });
// // };

// import {
//   CreateVendorBranchPayload,
//   GetVendorBranchParams,
//   VendorBranchService,
// } from "@/service/vendorBranch.service";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// export const useGetVendorBranch = (params: GetVendorBranchParams = {}) => {
//   return useQuery({
//     queryKey: ["vendor-branches", params],
//     queryFn: () => VendorBranchService.getVendorBranch(params),
//   });
// };

// export const useCreateVendorBranch = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (payload: CreateVendorBranchPayload) =>
//       VendorBranchService.createVendorBranch(payload),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["vendor-branches"] });
//     },
//   });
// };

import {
  CreateVendorBranchPayload,
  GetVendorBranchParams,
  UpdateVendorBranchPayload,
  VendorBranchService,
} from "@/service/vendorBranch.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetVendorBranch = (params: GetVendorBranchParams = {}) => {
  return useQuery({
    queryKey: ["vendor-branches", params],
    queryFn: () => VendorBranchService.getVendorBranch(params),
  });
};

export const useGetVendorBranchById = (id: string) => {
  return useQuery({
    queryKey: ["vendor-branch", id],
    queryFn: () => VendorBranchService.getVendorBranchById(id),
    enabled: Boolean(id),
  });
};

export const useCreateVendorBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateVendorBranchPayload) =>
      VendorBranchService.createVendorBranch(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor-branches"] });
    },
  });
};

export const useUpdateVendorBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateVendorBranchPayload;
    }) => VendorBranchService.updateVendorBranch(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["vendor-branches"] });
      queryClient.invalidateQueries({
        queryKey: ["vendor-branch", variables.id],
      });
    },
  });
};

export const useDeleteVendorBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => VendorBranchService.deleteVendorBranch(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor-branches"] });
    },
  });
};
