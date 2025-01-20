import { useState } from "react";
import CommonFilter from "../../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../../components/table/BaseTable";
import Heading from "../../../components/table/Heading";
import { PERMISSION } from "../../../config/permissions.config";
import { ICompany } from "../../../interface/company/compnayDetails.interface";
import CompanyWorkstationTable from "../table/companyDetail/CompanyWorkstationTable";

interface Props {
  details: ICompany;
}

const CompanyWorkStation: React.FC<Props> = ({ details }) => {
  const companyBranch = details?.companyBranchList || [];

  const Header: TableHeader[] = [
    { title: "BRANCH NAME" },
    { title: "ADDRESS" },
    { title: "TAX NUMBER" },
  ];

  const [searchValue, setSearchValue] = useState<string>("");
  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const exportHeaders = [
    { label: "BRANCH NAME", key: "branchName" },
    { label: "ADDRESS", key: "area" },
    { label: "TAX NUMBER", key: "taxNumber" },
  ];

  const filteredData = companyBranch.filter((branch) =>
    branch.branchName.toLowerCase().includes(searchValue.toLowerCase())
  );

  const exportData = checkedBoxes.length
    ? filteredData.filter((data: any) => checkedBoxes.includes(data._id))
    : filteredData;

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
  };

  return (
    <>
      <div className="px-8">
        <Heading heading={"Branch"} />
        <CommonFilter
          showWorkstation={false}
          showSearch
          headers={exportHeaders}
          showCSV={true}
          fileName="Clients Data"
          updated={exportData}
          searchPlaceHolder={"Search ..."}
          permissions={[PERMISSION.MANAGE_VENDOR, PERMISSION.CREATE_VENDOR]}
          onSearchChange={handleSearchChange}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          showAction={false}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={filteredData}
          tableData={
            <CompanyWorkstationTable
              data={filteredData}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
            />
          }
        />
      </div>
    </>
  );
};

export default CompanyWorkStation;
