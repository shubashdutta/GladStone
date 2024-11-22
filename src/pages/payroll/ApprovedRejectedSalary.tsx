import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import { useDeleteLeave } from "../../hooks/leave/leaveRequest.hook";
import { useGetAllApprovedAndRejectedAdvanceSalary } from "../../hooks/payroll/advanceSalary.hook";
import { PERMISSION } from "../../config/permissions.config";
import PATH from "../../constants/path";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import ApprovedRejectedSalaryTable from "../../components/table/payroll/ApprovedAndRejectedSalaryTable";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";

const ApprovedAndRejectedSalaryRequest = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [approvedRejectedSalaryData, setApprovedRejectedSalaryData] = useState(
    []
  );
  const [refetchData, setRefetchData] = useState(false);

  const {
    data: allApprovedRejectedSalary,
    isLoading: approvedRejectedSalaryLoading,
  } = useGetAllApprovedAndRejectedAdvanceSalary({
    limit: 10,
    page: currentPage,
    refetchData,
  });

  const fetchSearchedApprovedRejectedSalary = async () => {
    const response = await get({
      url: `api/v1/advance-salary/approved-rejected/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setApprovedRejectedSalaryData(getValue(response, "advanceSalaries"));
  };

  useEffect(() => {
    if (!approvedRejectedSalaryLoading && allApprovedRejectedSalary) {
      setApprovedRejectedSalaryData(
        getValue(allApprovedRejectedSalary, "advanceSalaries")
      );
    }
  }, [allApprovedRejectedSalary, approvedRejectedSalaryLoading]);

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
      fetchSearchedApprovedRejectedSalary();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const { mutateAsync: deleteClient, isPending: isDeleting } = useDeleteLeave();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "REQUESTED DATE" },
    { title: "REQUESTED AMOUNT" },
    { title: "APPROVED AMOUNT" },
    { title: "STATUS" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/advance-salary/approved-rejected` });
    exportToCSV(
      getValue(data, "advanceSalaries.results"),
      "Advance Salaries Data"
    );
  };

  const onCloseClick = () => {
    setVisible(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setId(id);
  };

  const onEditClick = (id: string) => {
    setId(id);
  };
  // const onViewClick = (id: string) => {
  // };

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

  const onClientDelete = async () => {
    try {
      const response = await deleteClient({
        id: id,
      });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
    } catch (error) {
      showErrorMessage(getValue(error, "message"));
    }
  };

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };

  const pages = [
    // { name: "Manual Salary", path: `${PATH.manualSalary}` },
    {
      name: "Pending Salary Request",
      path: `${PATH.advanceSalaryRequest}`,
    },
    {
      name: "Approved Rejected Request",
      path: `${PATH.approvedRejectedSalaryRequest}`,
    },
  ];
  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8 pt-10">
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={() => {}}
          showButton={false}
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_PAYROLL, PERMISSION.CREATE_PAYROLL]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(approvedRejectedSalaryData, "results", [])}
          showAction={false}
          tableData={
            <ApprovedRejectedSalaryTable
              data={getValue(approvedRejectedSalaryData, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={() => {}}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={
            approvedRejectedSalaryData &&
            getValue(approvedRejectedSalaryData, "totalPages")
          }
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Salary Request"
      />
    </>
  );
};

export default ApprovedAndRejectedSalaryRequest;
