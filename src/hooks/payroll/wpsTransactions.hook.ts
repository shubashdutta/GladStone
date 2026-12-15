import { useMutation, useQuery } from "@tanstack/react-query";
import { get, post } from "@/api/client";
import { Endpoints } from "@/api/endpoints";
import { queryClient } from "@/main";
import { WPS_RECONCILIATION_QUERY } from "./wpsReconciliation.hook";
import { showErrorMessage, showSuccessMessage } from "@/utils/toast";
import {
  AcceptBankAmountResponse,
  IWpsTransactionsParams,
  WpsTransactionsResponse,
} from "@/interface/payroll/wps.interface";

export const WPS_TRANSACTIONS_QUERY = {
  transactions: "wpsTransactions",
};

export const useWpsTransactions = ({
  date,
  salaryMonth,
  company,
  matchStatus,
  bankStatus,
  search,
  page = 1,
  limit = 20,
  enabled = true,
}: IWpsTransactionsParams) => {
  const params: Record<string, string | number> = {
    page,
    limit,
  };

  if (date) params.date = date;
  if (salaryMonth) params.salaryMonth = salaryMonth;
  if (company) params.company = company;
  if (matchStatus) params.matchStatus = matchStatus;
  if (bankStatus) params.bankStatus = bankStatus;
  if (search?.trim()) params.search = search.trim();

  return useQuery<WpsTransactionsResponse>({
    queryKey: [
      WPS_TRANSACTIONS_QUERY.transactions,
      date || "",
      salaryMonth || "",
      company || "",
      matchStatus || "",
      bankStatus || "",
      search || "",
      page,
      limit,
    ],
    queryFn: () =>
      get({
        url: Endpoints.PAYROLL.WPS_TRANSACTIONS,
        params,
      }),
    enabled,
    refetchOnWindowFocus: false,
  });
};

export const useAcceptBankAmount = () =>
  useMutation<AcceptBankAmountResponse, Error, { id: string }>({
    mutationFn: ({ id }) =>
      post({
        url: Endpoints.PAYROLL.WPS_ACCEPT_BANK_AMOUNT(id),
      }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [WPS_TRANSACTIONS_QUERY.transactions],
      });
      queryClient.invalidateQueries({
        queryKey: [WPS_RECONCILIATION_QUERY.reconciliation],
      });
      queryClient.invalidateQueries({
        queryKey: ["payroll"],
      });
      const prev = response?.previousNetSalary;
      const next = response?.netSalary;
      const detail =
        prev !== undefined && next !== undefined
          ? ` (Net Salary: ${prev} → ${next})`
          : "";
      showSuccessMessage(`Bank amount accepted${detail}`);
    },
    onError: (error) => {
      showErrorMessage(
        error instanceof Error ? error.message : "Failed to accept bank amount"
      );
    },
  });
