import { useQuery } from "@tanstack/react-query";
import { get } from "@/api/client";
import { Endpoints } from "@/api/endpoints";
import {
  IWpsReconciliationParams,
  IWpsReconciliationResponse,
} from "@/interface/payroll/wps.interface";

export const WPS_RECONCILIATION_QUERY = {
  reconciliation: "wpsReconciliation",
};

export const useWpsReconciliation = ({
  date,
  company,
  enabled = true,
}: IWpsReconciliationParams) => {
  return useQuery<IWpsReconciliationResponse>({
    queryKey: [WPS_RECONCILIATION_QUERY.reconciliation, date, company || ""],
    queryFn: () =>
      get({
        url: Endpoints.PAYROLL.WPS_RECONCILIATION,
        params: {
          date,
          ...(company ? { company } : {}),
        },
      }),
    enabled: Boolean(date) && enabled,
    refetchOnWindowFocus: false,
  });
};
