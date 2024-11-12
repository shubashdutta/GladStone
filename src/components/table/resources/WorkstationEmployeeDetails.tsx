import { Outlet, useParams } from "react-router-dom";
import CustomPaginationTab from "../../tabs/CustomPaginationTab";
import CommonFilter from "../../filter/CommonFilter";
import PATH from "../../../constants/path";
import BaseTable, { TableHeader } from "../BaseTable";
import EmployeeListTable from "./EmployeeListTable";
import { useEffect, useState } from "react";
import { useGetAllWorkstationWithEmployee } from "../../../hooks/workstation.hook";
import { getValue } from "../../../utils/object";
import { get } from "../../../api/client";
import { exportToWorkstationCSV } from "../../../utils/exportWorkstationCSV";

const WorkstationEmployeeDetails = () => {
  const { id } = useParams();

  const onExport = async () => {
    const data = await get({
      url: `api/v1/workstation/employee-data?filter={"workStation":"${id}"}`,
    });
    const fields = [
      "name",
      "contact",
      "email",
      "nationality",
      "gender",
      "workstation.name",
      "totalEmployees",
    ];

    exportToWorkstationCSV(
      getValue(data, "workstations"),
      "Workstations Data",
      fields
    );
  };
  const [workStationData, setWorkstationData] = useState([]);

  const { data: allWorkStationData, isLoading: workStationLoading } =
    useGetAllWorkstationWithEmployee({
      page: 1,
      limit: 10,
      refetchData: true,
      // Use the correct filter format with JSON encoding
      filter: id ? `{"workStation":"${id}"}` : "",
    });

  useEffect(() => {
    if (!workStationLoading && allWorkStationData) {
      setWorkstationData(getValue(allWorkStationData, "workstations"));
    }
  }, [allWorkStationData, workStationLoading]);

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "CONTACTNO" },
    { title: "EMAIL" },
    { title: "NATIONALITY" },
    { title: "GENDER" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const pages = [
    { name: "Workstation", path: `${PATH.workstation}` },
    { name: "EmployeeList", path: `${PATH.workstationEmployee}` },
  ];

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <h1 className="text-base font-semi px-8 max-w-5xl my-2">
        {allWorkStationData?.workstations[0]?.workStationDetails?.name}
      </h1>
      <div className="px-8">
        <CommonFilter
          onExportButton={onExport}
          showSearch
          showExportButton
          searchPlaceHolder={"Search ..."}
          buttonName="Add WorkStation"
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={workStationData}
          showAction={false}
          tableData={
            <EmployeeListTable
              data={workStationData}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
            />
          }
        />
      </div>
    </>
  );
};

export default WorkstationEmployeeDetails;
