import { useParams } from "react-router-dom";

import BasicTab from "../../../components/custom/BasicTab";
import CompanyInfo from "../partial/CompanyInfo";
import CompanyClient from "../partial/CompanyClient";
import CompanyWorkStation from "../partial/CompanyWorkstation";
import CompanyEmployee from "../partial/CompanyEmployee";
import CompanyPayroll from "../partial/CompanyPayroll";
import { useGetSingleCompanyDetails } from "../../../hooks/company.hook";
const CompanyDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleCompanyDetails(id!);
  const tabs = [
    {
      label: "Company Info",
      content: <CompanyInfo id={id} />,
    },
    {
      label: "Client",
      content: <CompanyClient details={details} />,
    },
    {
      label: "Workstation/Branch",
      content: <CompanyWorkStation details={details} />,
    },
    {
      label: "Employees",
      content: <CompanyEmployee details={details} />,
    },
    {
      label: "Payroll Management",
      content: <CompanyPayroll details={details} />,
    },
  ];
  return (
    <>
      <BasicTab tabs={tabs} />
    </>
  );
};

export default CompanyDetails;
