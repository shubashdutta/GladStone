// src/hooks/company/useEmployeeCompany.hook.ts (or matching path)
import { EmployeeCompanyService } from "@/service/EmployeeComany.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const EMPLOYEE_COMPANY_QUERY_KEY = ["employee-company"];

export const useCreateEmployeeCompany = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: FormData | Record<string, unknown>) =>
      EmployeeCompanyService.createEmployeeCompany(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EMPLOYEE_COMPANY_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["company"] });
    },
  });
};
