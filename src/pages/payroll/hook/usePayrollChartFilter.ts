import { useGetAllClient } from "@/hooks/client.hook";
import { useGetAllCompany } from "@/hooks/company.hook";
import { useAuthContext } from "@/hooks/contextConsumer.hook";
import { useGetAllWorkstationWithClient } from "@/hooks/workstation.hook";
import { ICompaniesResult } from "@/interface/company/company.interface";
import { useState } from "react";

export const usePayrollChartFilter = () => {
  const {
    globalClient,
    globalWorkstation,
    setGlobalClient,
    setGlobalWorkstation,
    globalCompany,
    setGlobalCompany,
    formDate,
    setFormDate,
    toDate,
    setToDate,
  } = useAuthContext();
  const [isOpen, setIsOpen] = useState(false);
  const handleModalOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsOpen(true);
  };
  const { data: allClient } = useGetAllClient({
    limit: 100,
    page: 1,
  });
  const { data: allCompany } = useGetAllCompany({
    limit: 100,
    page: 1,
  });
  const { data: allWorkStationData } = useGetAllWorkstationWithClient({
    limit: 100,
    page: 1,
    filter: globalClient,
  });

  // Generate select data
  const companyData = (allCompany?.companies?.results || []).map(
    (company: ICompaniesResult) => ({
      label: company?.companyName,
      value: company?._id,
    })
  );

  const clientData = (allClient?.clients?.results || []).map(
    (clients: any) => ({
      label: clients?.clientName,
      value: clients?._id,
    })
  );
  const workstationData = (
    allWorkStationData?.workstations?.results || []
  )?.map((work: any) => ({
    label: work?.name,
    value: work?._id,
  }));

  return {
    companyData,
    clientData,
    workstationData,
    globalClient,
    globalWorkstation,
    globalCompany,
    setGlobalClient,
    setGlobalWorkstation,
    setGlobalCompany,
    formDate,
    setFormDate,
    toDate,
    setToDate,
    handleModalOpen,
    isOpen,
    setIsOpen,
  };
};
