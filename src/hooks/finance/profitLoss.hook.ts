import { useQuery } from "@tanstack/react-query";
import { get } from "../../api/client";

const PROFIT_LOSS_QUERY = {
  profitLoss: "profitLoss",
};

type Filter = {
  from: string;
  to: string;
};

type ProfitLossResponse = {
  data: any;
};

// Define the hook
export const useGetAllProfitLoss = (filter: Filter) => {
  return useQuery<ProfitLossResponse>({
    queryKey: [PROFIT_LOSS_QUERY.profitLoss, filter],
    queryFn: async () => {
      const filterString = JSON.stringify(filter);
      const response = await get({
        url: `api/v1/finance/profit-loss/?filter=${encodeURIComponent(filterString)}`,
      });
      return response; 
    },
  });
};
