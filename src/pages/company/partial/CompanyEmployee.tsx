import { useEffect, useState } from "react";
import CommonFilter from "../../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../../components/table/BaseTable";
import Heading from "../../../components/table/Heading";
import { PERMISSION } from "../../../config/permissions.config";
import { ICompany } from "../../../interface/company/compnayDetails.interface";
import CompanyEmployeeTable from "../table/companyDetail/CompanyEmployeeTable";

interface Props {
  details: ICompany;
}

const CompanyEmployee: React.FC<Props> = ({ details }) => {
  const [searchValue, setSearchValue] = useState("");
  const [employeeData, setEmployeeData] = useState<any[]>([]);
  const allEmployeesData = details?.employeesList || [];
  useEffect(() => {
    if (searchValue) {
      const filteredEmployees = allEmployeesData.filter((employee: any) =>
        employee.name.toLowerCase().includes(searchValue.toLowerCase())
      );
      setEmployeeData(filteredEmployees);
    } else {
      setEmployeeData(allEmployeesData);
    }
  }, [details, searchValue]);

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "CONTACT" },
    { title: "JOB TITLE" },
    { title: "PASSPORT NO" },
    { title: "EMIRATE ID" },
    { title: "JOINING DATE" },
    { title: "ENTRY PERMIT ID" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const exportHeaders = [
    { label: "NAME", key: "name" },
    { label: "CONTACT", key: "contact" },
    { label: "JOB TITLE", key: "worker" },
    { label: "PASSPORT NO", key: "passport.idNumber" },
    { label: "EMIRATE ID", key: "emirateId.idNumber" },
    { label: "JOINING DATE", key: "joiningDate" },
    { label: "ENTRY PERMIT ID", key: "entryPermit.idNumber" },
  ];

  const exportData = employeeData || [];
  const filterData = exportData.filter((item: any) =>
    checkedBoxes.includes(item._id)
  );

  return (
    <>
      <div className="px-8">
        <Heading heading={"Employees"} />
        <CommonFilter
          showSearch
          showCSV={true}
          fileName="Employee list"
          showWorkstation={false}
          headers={exportHeaders}
          updated={filterData}
          searchPlaceHolder={"Search ..."}
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_EMPLOYEE, PERMISSION.CREATE_EMPLOYEE]}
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
          tableCheckedData={allEmployeesData}
          tableData={
            <CompanyEmployeeTable
              data={employeeData}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
            />
          }
        />
      </div>
    </>
  );
};

export default CompanyEmployee;
