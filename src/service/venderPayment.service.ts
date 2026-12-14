import { deleteApi, getWithToken, post, put } from "@/api/client";

export interface CreateVendorPaymentPayload {
  vendor: string;
  vendorBranch: string;
  salaryMonth: string;
  amount: number;
  paymentMethod: string;
  paymentDate: string;
  reference: string;
  status: string;
  remarks: string;
}

export interface VendorPayment {
  _id: string;
  vendor?: { _id: string; companyName?: string } | null;
  vendorBranch?: { _id: string; branchName?: string } | null;
  salaryMonth?: string;
  amount?: number;
  paymentMethod?: string;
  paymentDate?: string;
  reference?: string;
  status?: string;
  receivedByName?: string;
  remarks?: string;
}

export interface VendorPaymentsResponse {
  success: true;
  vendorPayments: {
    results: VendorPayment[];
    currentPage: number;
    totalPages: number;
    totalCount: number;
    totalReceived: number;
  };
}

export const VendorPaymentService = {
  create: (payload: CreateVendorPaymentPayload) =>
    post({ url: "api/v1/payroll/vendor-payment", body: payload }),

  getById: async (id: string): Promise<VendorPayment> => {
    const response: unknown = await getWithToken({
      url: `api/v1/payroll/vendor-payment/${encodeURIComponent(id)}`,
    });
    if (
      typeof response !== "object" ||
      response === null ||
      !("success" in response) ||
      response.success !== true ||
      !("vendorPayment" in response) ||
      typeof response.vendorPayment !== "object" ||
      response.vendorPayment === null ||
      !("_id" in response.vendorPayment) ||
      response.vendorPayment._id !== id
    ) {
      throw new Error("Invalid vendor payment details response.");
    }
    return response.vendorPayment as VendorPayment;
  },

  update: (id: string, payload: CreateVendorPaymentPayload) =>
    put({
      url: `api/v1/payroll/vendor-payment/${encodeURIComponent(id)}`,
      body: payload,
    }),

  delete: (id: string) =>
    deleteApi({
      url: `api/v1/payroll/vendor-payment/${encodeURIComponent(id)}`,
    }),

  getVemdorPayment: async () => {
    const response: unknown = await getWithToken({
      url: "api/v1/payroll/vendor-payment",
    });
    if (
      typeof response !== "object" ||
      response === null ||
      !("success" in response) ||
      response.success !== true ||
      !("vendorPayments" in response) ||
      typeof response.vendorPayments !== "object" ||
      response.vendorPayments === null ||
      !("results" in response.vendorPayments) ||
      !Array.isArray(response.vendorPayments.results) ||
      !response.vendorPayments.results.every(
        (payment: unknown) =>
          typeof payment === "object" &&
          payment !== null &&
          "_id" in payment &&
          typeof payment._id === "string",
      )
    ) {
      throw new Error("Invalid vendor payments response.");
    }
    return response as VendorPaymentsResponse;
  },
};
