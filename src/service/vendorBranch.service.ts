// import { postWithToken } from "@/api/client";

// export interface CreateVendorBranchPayload {
//   vendor: string;
//   branchName: string;
//   branchEmail?: string;
//   branchPhoneNumber?: string;
//   contactPersonName?: string;
//   contactPersonMobile?: string;
//   state?: string;
//   city?: string;
//   street?: string;
//   area?: string;
// }

// export const VendorBranchService = {
//   createVendorBranch: async (payload: CreateVendorBranchPayload) => {
//     const res = await postWithToken({
//       url: "/api/v1/vendor-branch",
//       body: payload,
//     });
//     return res;
//   },

// };

import { deleteApi, getWithToken, postWithToken, put } from "@/api/client";

export interface CreateVendorBranchPayload {
  vendor: string;
  branchName: string;
  branchEmail?: string;
  branchPhoneNumber?: string;
  contactPersonName?: string;
  contactPersonMobile?: string;
  state?: string;
  city?: string;
  street?: string;
  area?: string;
}

export type UpdateVendorBranchPayload = Partial<CreateVendorBranchPayload>;

export interface GetVendorBranchParams {
  page?: number;
  limit?: number;
  vendor?: string;
  search?: string;
}

export const VendorBranchService = {
  getVendorBranch: async (params: GetVendorBranchParams = {}) => {
    const query = new URLSearchParams();
    if (params.page !== undefined) query.set("page", String(params.page));
    if (params.limit !== undefined) query.set("limit", String(params.limit));
    if (params.vendor?.trim()) query.set("vendor", params.vendor.trim());
    if (params.search?.trim()) query.set("search", params.search.trim());

    const queryString = query.toString();
    const url = queryString
      ? `/api/v1/vendor-branch?${queryString}`
      : "/api/v1/vendor-branch";

    return await getWithToken({ url });
  },

  createVendorBranch: async (payload: CreateVendorBranchPayload) => {
    return await postWithToken({
      url: "/api/v1/vendor-branch",
      body: payload,
    });
  },

  getVendorBranchById: async (id: string) => {
    return await getWithToken({
      url: `/api/v1/vendor-branch/${id}`,
    });
  },

  updateVendorBranch: async (
    id: string,
    payload: UpdateVendorBranchPayload,
  ) => {
    return await put({
      url: `/api/v1/vendor-branch/${id}`,
      body: payload,
    });
  },

  deleteVendorBranch: async (id: string) => {
    return await deleteApi({
      url: `/api/v1/vendor-branch/${id}`,
    });
  },
};
