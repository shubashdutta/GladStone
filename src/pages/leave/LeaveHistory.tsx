import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import { getValue } from "../../utils/object";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import PATH from "../../constants/path";
import { useGetAllLeaveHistory } from "../../hooks/leave/leaveRequest.hook";
import LeaveHistoryTable from "../../components/table/leave/LeaveHistoryTable";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";

const LeaveHistory = () => {
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [leaveRequestData, setLeaveRequestData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);
  const { data: allLeaveRequestsData, isLoading: leaveRequestLoading } =
    useGetAllLeaveHistory({
      limit: 10,
      page: currentPage,
      refetchData,
    });

  const fetchSearchedLeaveRequests = async () => {
    const response = await get({
      url: `api/v1/leave/request/approved-rejected/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setLeaveRequestData(getValue(response, "leaveRequests"));
  };

  useEffect(() => {
    if (!leaveRequestLoading && allLeaveRequestsData) {
      setLeaveRequestData(getValue(allLeaveRequestsData, "leaveRequests"));
    }
  }, [allLeaveRequestsData, leaveRequestLoading]);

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
      fetchSearchedLeaveRequests();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const Header: TableHeader[] = [
    { title: "EMPLOYEE NAME" },
    { title: "DURATION" },
    { title: "START DATE" },
    { title: "END DATE" },
    { title: "LEAVE TYPE" },
    { title: "REASON" },
    { title: "SUBSITUTE" },
    // { title: "IS PAID LEAVE" },
    { title: "STATUS" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/leave/request/approved-rejected` });
    exportToCSV(getValue(data, "leaveRequests.results"), "Leave  Data");
  };

  // const onViewClick = (id: string) => {
  // };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };

  const pages = [
    { name: "Leave Request", path: `${PATH.leaveRequest}` },
    { name: "leave History", path: `${PATH.leaveHistory}` },
    { name: "Manage Leave", path: `${PATH.manageLeave}` },
    { name: "Leave Employee List", path: `${PATH.leaveEmployeelist}` },
  ];

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <Heading heading={"Leave History"} />
        <CommonFilter
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={() => {}}
          showButton={false}
          showSearch
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_LEAVE, PERMISSION.CREATE_LEAVE]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(leaveRequestData, "results", [])}
          showAction={false}
          tableData={
            <LeaveHistoryTable
              data={getValue(leaveRequestData, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onView={() => {}}
              showAction={false}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={leaveRequestData && getValue(leaveRequestData, "totalPages")}
        />
      </div>
    </>
  );
};

export default LeaveHistory;
