import { useEffect, useState } from "react";

import { Outlet, useParams } from "react-router-dom";
import { getValue } from "../../utils/object";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import PATH from "../../constants/path";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";

import CommonFilter from "../../components/filter/CommonFilter";
import { useGetAllClientEmployee } from "../../hooks/client.hook";
import ClientEmployeeTable from "./table/client/ClientEmployeeTable";
import Pagination from "../../components/pagination/CustomPagination";

const ClientEmployee = () => {
  const { id } = useParams();
  const [currentPage, setCurrentPage] = useState(1);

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
    useGetAllClientEmployee({ id: id || "", page: currentPage, limit: 100 });

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };

  useEffect(() => {
    if (!workStationLoading && allWorkStationData) {
      setWorkstationData(getValue(allWorkStationData, "employees.results"));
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
    { name: "Client", path: `${PATH.client}` },
    { name: "ClientEmployeeList", path: `${PATH.clientEmployee}` },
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
    return checkedBoxes.includes(item?._id);
  });

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      {/* <h1 className="text-base font-semi px-8 max-w-5xl my-2">
        {allWorkStationData?.workstations[0]?.workStationDetails?.name}
      </h1> */}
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
          tableCheckedData={allWorkStationData?.employees?.results || []}
          showAction={false}
          tableData={
            <ClientEmployeeTable
              data={workStationData}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={
            allWorkStationData &&
            getValue(allWorkStationData, "employees.totalPages")
          }
        />
      </div>
    </>
  );
};

export default ClientEmployee;
