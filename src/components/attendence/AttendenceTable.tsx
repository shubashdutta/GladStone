import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import EmployeeAttendanceTable from "../../components/table/employees/EmployeeAttendanceTable";
import { useGetAllAttendance } from "../../hooks/attendance/attendance.hook";
import Pagination from "../pagination/CustomPagination";
import { getValue } from "../../utils/object";
import { debounceApi } from "../../utils/debounce";
import { get } from "../../api/client";

const EmployeeAttendance = () => {
  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "WORK PLACE" },
    { title: "JOB TITLE" },
    { title: "CHECK IN" },
    { title: "CHECK OUT" },
    { title: "TOTAL HOUR" },
  ];
  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [attendanceData, setAttendanceData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allAttendancesData, isLoading: attendanceLoading } =
    useGetAllAttendance({
      limit: 100,
      page: currentPage,
      refetchData,
    });

  const fetchSearchedAttendance = async () => {
    const response = await get({
      url: `api/v1/attendance/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setAttendanceData(getValue(response, "attendances"));
  };

  useEffect(() => {
    if (!attendanceLoading && allAttendancesData) {
      setAttendanceData(getValue(allAttendancesData, "attendances"));
    }
  }, [allAttendancesData, attendanceLoading]);

  useEffect(() => {
    const debounceSearchUser = debounceApi(
      () => setSearchQuery(searchValue),
      1000
    );
    debounceSearchUser();

    return () => {
      debounceSearchUser.cancel();
    };
  }, [searchValue]);

  useEffect(() => {
    if (searchQuery) {
      fetchSearchedAttendance();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  useEffect(() => {
    const debounceSearchUser = debounceApi(
      () => setSearchQuery(searchValue),
      1000
    );
    debounceSearchUser();

    return () => {
      debounceSearchUser.cancel();
    };
  }, [searchValue]);

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };
  const exportHeaders = [
    { label: "NAME", key: "employee.name" },
    { label: "WORK PLACE", key: "employee.workStation.name" },
    { label: "JOB TITLE", key: "employee.job.title" },
    { label: "CHECK IN", key: "checkIn" },
    { label: "CHECK OUT", key: "checkOut" },
    { label: "TOTAL HOUR", key: "totalHour" },
  ];
  const exportData = allAttendancesData?.attendances?.results || [];
  const filteredData = exportData.filter((item: any) =>
    checkedBoxes.includes(item._id)
  );
  return (
    <>
      <div>
        <CommonFilter
          showSearch
          showCSV={true}
          updated={filteredData}
          headers={exportHeaders}
          fileName="Attendance Data"
          searchPlaceHolder={"Search ..."}
          showButton={false}
          onSearchChange={onSearchChange}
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
          tableCheckedData={getValue(attendanceData, "results", [])}
          tableData={
            <EmployeeAttendanceTable
              data={getValue(attendanceData, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              showAction={false}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={attendanceData && getValue(attendanceData, "totalPages")}
        />
      </div>
    </>
  );
};

export default EmployeeAttendance;
