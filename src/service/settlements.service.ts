import {
  deleteApi,
  getWithToken,
  patchWithToken,
  postWithToken,
  put,
} from "@/api/client";

export interface SettlementAdjustmentPayload {
  label: string;
  type: "earning" | "deduction";
  amount: number;
  remarks?: string;
}

export interface GetSettlementListParams {
  page?: number;
  limit?: number;
  status?: string;
  exitType?: string;
  company?: string;
  companyBranch?: string;
}
export interface CreateSettlementPayload {
  exitType: "resignation" | "termination";

  reason?: string;
  lastWorkingDate: string;
  gratuityOverride?: number;
  leaveEncashmentDays?: number;
  adjustments?: SettlementAdjustmentPayload[];
  employee: string;
}
export type UpdateSettlementPayload = Partial<CreateSettlementPayload>;
export interface UpdateSettlementParams {
  id: string;
  body: UpdateSettlementPayload;
}
export const SettlementServices = {
  makeSettlements: async (payload: CreateSettlementPayload) => {
    const res = await postWithToken({
      url: "/api/v1/final-settlement",
      body: payload,
    });
    return res;
  },
  getSettlementList: async (params: GetSettlementListParams = {}) => {
    const query = new URLSearchParams();

    if (params.page !== undefined) query.set("page", String(params.page));
    if (params.limit !== undefined) query.set("limit", String(params.limit));
    if (params.status) query.set("status", params.status);
    if (params.exitType && params.exitType !== "all") {
      query.set("exitType", params.exitType);
    }
    if (params.company) query.set("company", params.company);
    if (params.companyBranch) query.set("companyBranch", params.companyBranch);

    const queryString = query.toString();
    const url = queryString
      ? `/api/v1/final-settlement?${queryString}`
      : "/api/v1/final-settlement";

    const res = await getWithToken({ url });
    return res;
  },

  updateSettlement: async ({ id, body }: UpdateSettlementParams) => {
    const res = await put({
      url: `/api/v1/final-settlement/${id}`,
      body,
    });
    return res;
  },

  // In settlements.service.ts
  approveSettlement: async (id: string) => {
    const res = await patchWithToken({
      url: `/api/v1/final-settlement/${id}/approve`,
    });
    return res;
  },

  paySettlement: async (id: string) => {
    const res = await patchWithToken({
      url: `/api/v1/final-settlement/${id}/pay`,
    });
    return res;
  },
  deleteSettlement: async (id: string) => {
    const res = await deleteApi({
      url: `/api/v1/final-settlement/${id}`,
    });
    return res;
  },
};

// 1. Vendor Branch ko kam ra
// 2. company

//  vactor data base
