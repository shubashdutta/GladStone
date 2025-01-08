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

  const fields = [
    { label: "Name", key: "name" },
    { label: "Email", key: "email" },
    { label: "Nationality", key: "nationality" },
    { label: "Gender", key: "gender" },
    { label: "passport no", key: "passport.idNumber" },
    { label: "emirate id", key: "emirateId.idNumber" },
    { label: "Workstation Name", key: "workstationName" },
    { label: "Total Employees", key: "totalEmployees" },
  ];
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
    { title: "PASSPORT NO." },
    { title: "EMIRATE ID" },
    { title: "NATIONALITY" },
    { title: "GENDER" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const pages = [
    { name: "Workstation", path: `${PATH.workstation}` },
    { name: "EmployeeList", path: `${PATH.workstationEmployee}` },
  ];

  const updated = allWorkStationData?.workstations
    ?.map((item: any) => {
      if (!item?.employees || !Array.isArray(item.employees)) return []; // Safeguard
      return item.employees.map((emp: any) => ({
        ...emp,
        workstationName: item?.workStationDetails?.name || "Unknown",
        totalEmployees: item?.totalEmployees || "Unknown", // Default value
      }));
    })
    .flat();

  const filterData = updated?.filter((item: any) => {
    if (!item?._id) {
      console.warn("Missing _id in item:", item); // Debug missing `_id`
      return false;
    }
    return checkedBoxes.includes(item._id);
  });

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <h1 className="text-base font-semi px-8 max-w-5xl my-2">
        {allWorkStationData?.workstations[0]?.workStationDetails?.name}
      </h1>
      <div className="px-8">
        <CommonFilter
          showCSV={true}
          fileName="Workstations Employee Data"
          headers={fields}
          updated={filterData || []}
          showSearch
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
          tableCheckedData={allWorkStationData?.workstations[0]?.employees}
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
