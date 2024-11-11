import { Outlet, useParams } from "react-router-dom";
import CustomPaginationTab from "../../tabs/CustomPaginationTab";
import CommonFilter from "../../filter/CommonFilter";
import PATH from "../../../constants/path";
import BaseTable, { TableHeader } from "../BaseTable";
import EmployeeListTable from "./EmployeeListTable";
import { useEffect, useState } from "react";
import { useGetAllWorkstationWithEmployee } from "../../../hooks/workstation.hook";
import { getValue } from "../../../utils/object";

const WorkstationEmployeeDetails = () => {
  const { id } = useParams();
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

  console.log({ workStationData: workStationData });
  const pages = [
    { name: "Workstation", path: `${PATH.workstation}` },
    { name: "EmployeeList", path: `${PATH.workstationEmployee}` },
  ];
  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />

      <div className="px-8">
        <CommonFilter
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
