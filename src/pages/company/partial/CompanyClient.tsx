import React, { useEffect, useState } from "react";
import CommonFilter from "../../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../../components/table/BaseTable";
import Heading from "../../../components/table/Heading";
import ClientTable from "../../../components/table/dashboard/ClientTable";
import { Outlet } from "react-router-dom";
import { PERMISSION } from "../../../config/permissions.config";
import { ICompany } from "../../../interface/company/compnayDetails.interface";

interface Props {
  details: ICompany;
}

const CompanyClient: React.FC<Props> = ({ details }) => {
  const [searchValue, setSearchValue] = useState("");

  const [clientData, setClientData] = useState<any[]>([]);

  const allClientsData = details?.clientList || [];

  useEffect(() => {
    if (searchValue) {
      const filtered = allClientsData.filter((client: any) =>
        client.clientName.toLowerCase().includes(searchValue.toLowerCase())
      );
      setClientData(filtered);
    } else {
      setClientData(allClientsData);
    }
  }, [searchValue, allClientsData]);

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "SUPPLIED MANPOWER" },
    { title: "PAY RATE/HR." },
    { title: "SALARY" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const exportHeaders = [
    { label: "NAME", key: "clientName" },
    { label: "SUPPLIED MANPOWER", key: "suppliedManPower" },
    { label: "PAY RATE/HR.", key: "payRate" },
    { label: "SALARY", key: "monthlySalary" },
    { label: "AREA", key: "area" },
  ];
  const exportData = clientData;
  const filteredData = exportData?.filter((data: any) =>
    checkedBoxes.includes(data._id)
  );

  return (
    <>
      <Outlet />
      <div className="px-8">
        <Heading heading={"Client"} />
        <CommonFilter
          showWorkstation={false}
          headers={exportHeaders}
          showCSV={true}
          fileName="Clients Data"
          updated={filteredData}
          searchPlaceHolder={"Search ..."}
          showSearch
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_CLIENT, PERMISSION.CREATE_CLIENT]}
        />
        <BaseTable
          showCheckBox={true}
          showAction={false}
          showOrder={false}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={clientData || []}
          tableData={
            <ClientTable
              data={clientData || []}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              showAction={false}
            />
          }
        />
      </div>
    </>
  );
};

export default CompanyClient;
