import { IPayrollStatsPayrollsStats } from "./../interface/payrollstats.interface";
import { get } from "@/api/client";
import { Endpoints } from "@/api/endpoints";
import { useAuthContext } from "@/hooks/contextConsumer.hook";
import { useQuery } from "@tanstack/react-query";

export const PAYROLLSTATS_QUERY = {
  payrollStats: "payrollStats",
};

export const usePayrollStats = () => {
  const { globalWorkstation, toDate } = useAuthContext();

  const filter = {
    workStation: globalWorkstation,
    date: toDate
      ? toDate.toLocaleDateString("en-CA") // "2025-04-30"
      : null,
  };
  const {
    data: payrollStatsData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: [PAYROLLSTATS_QUERY.payrollStats, globalWorkstation, toDate],
    queryFn: () => {
      return get({
        url: `${Endpoints.PAYROLL.STATS}?filter=${encodeURIComponent(
          JSON.stringify(filter)
        )}`,
      });
    },
  });

  return {
    payrollStatsData:
      payrollStatsData?.payrollsStats as IPayrollStatsPayrollsStats,
    isLoading,
    isError,
  };
};
