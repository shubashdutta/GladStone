import { useQuery } from "@tanstack/react-query";
import { get } from "../../api/client";

const VAT = {
  vat: "vat",
};

type Filter = {
  from: string;
  to: string;
};

type VatResponse = {
  data: any;
};

// Define the hook
export const useGetAllVat = (filter: Filter) => {
  return useQuery<VatResponse>({
    queryKey: [VAT.vat, filter],
    queryFn: async () => {
      const filterString = JSON.stringify(filter);
      const response = await get({
        url: `api/v1/finance/vat/?filter=${encodeURIComponent(filterString)}`,
      });
      return response; 
    },
  });
};
