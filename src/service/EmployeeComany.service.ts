// src/service/employeeCompany.service.ts (or matching path)
import { postWithToken } from "@/api/client";

export const EmployeeCompanyService = {
  createEmployeeCompany: async (
    payload: FormData | Record<string, unknown>,
  ) => {
    const res = await postWithToken({
      url: "api/v1/company",
      body: payload,
    });
    return res;
  },
};
