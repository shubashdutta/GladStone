import { useParams } from "react-router-dom";

import BasicTab from "../../../components/custom/BasicTab";
import CompanyInfo from "../../../components/company/CompanyInfo";
import CompanyClient from "../../../components/company/CompanyClient";
import CompanyWorkStation from "../../../components/company/CompanyWorkstation";
import CompanyEmployee from "../../../components/company/CompanyEmployee";
import CompanyPayroll from "../../../components/company/CompanyPayroll";
const CompanyDetails = () => {
  const { id } = useParams();

  const tabs = [
    {
      label: "Company Info",
      content: <CompanyInfo id={id} />,
    },
    {
      label: "Client",
      content: <CompanyClient />,
    },
    {
      label: "Workstation/Branch",
      content: <CompanyWorkStation />,
    },
    {
      label: "Employees",
      content: <CompanyEmployee />,
    },
    {
      label: "Payroll Management",
      content: <CompanyPayroll />,
    },
  ];
  return (
    <>
      <BasicTab tabs={tabs} />
    </>
  );
};

export default CompanyDetails;
