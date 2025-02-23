import { useEffect, useState } from "react";
import CommonFilter from "../../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../../components/table/BaseTable";
import EmployeeAttendanceTable from "../table/EmployeeAttendanceTable";
import { useGetAllAttendance } from "../../../hooks/attendance/attendance.hook";
import Pagination from "../../../components/pagination/CustomPagination";
import { getValue } from "../../../utils/object";
import { debounceApi } from "../../../utils/debounce";
import { useAuthContext } from "../../../hooks/contextConsumer.hook";
import { format } from "date-fns";

const EmployeeAttendance = () => {
  const { formDate, toDate, globalClient, globalWorkstation } =
    useAuthContext();
  const formattedFormDateDate = !formDate
    ? format(new Date(), "yyyy-MM-dd")
    : format(formDate, "yyyy-MM-dd");
  const formattedToDate = !toDate
    ? format(new Date(), "yyyy-MM-dd")
    : format(toDate, "yyyy-MM-dd");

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

  const {
    data: allAttendancesData,
    isLoading: attendanceLoading,
    refetch: refetchAttendance,
  } = useGetAllAttendance({
    limit: 100,
    page: currentPage,

    searchQuery: searchQuery,

    filter: {
      fromDate: formattedFormDateDate,
      toDate: formattedToDate,
      client: globalClient,
      workStation: globalWorkstation,
    },
  });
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
    refetchAttendance();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    searchQuery,
    formDate,
    toDate,
    globalClient,
    globalWorkstation,
    refetchAttendance,
  ]);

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
    { label: "WORK PLACE", key: "workStation.name" },
    { label: "JOB TITLE", key: "job.title" },
    { label: "CHECK IN", key: "checkIn" },
    { label: "CHECK OUT", key: "checkOut" },
    { label: "TOTAL HOUR", key: "totalHour" },
  ];
  const exportData = getValue(allAttendancesData, "attendances.results", []);
  const filteredData = exportData?.filter((item: any) =>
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
          showDuration={true}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          showAction={true}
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
              showAction={true}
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
