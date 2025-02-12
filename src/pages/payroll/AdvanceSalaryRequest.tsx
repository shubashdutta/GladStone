import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import { useDeleteLeave } from "../../hooks/leave/leaveRequest.hook";
import RejectModal from "../../components/modal/RejectModal";
import {
  useGetAllAdvanceSalary,
  useUpdateAdvanceSalaryStatus,
} from "../../hooks/payroll/advanceSalary.hook";
import AdvanceSalaryTable from "./table/AdvanceSalaryRequestTable";
import ApproveSalaryModal from "../../components/modal/salaryApproveReject/ApproveSalaryModal";
import { useForm } from "react-hook-form";
import { PERMISSION } from "../../config/permissions.config";
import PATH from "../../constants/path";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";
import RequestAdvanceSalary from "./modal/RequestAdvanceSalary";

const AdvanceSalaryRequest = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [approveModal, setApproveModal] = useState(false);
  const [rejectModal, setRejectModal] = useState(false);
  const [status, setStatus] = useState("");
  const [amount, setAmount] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pendingAdvanceSalary, setPendingAdvanceSalaryData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);
  const [requestSalary, setRequestSalary] = useState(false);

  const {
    data: allPendingAdvanceSalariesData,
    isLoading: advanceSalaryLoading,
  } = useGetAllAdvanceSalary({
    limit: 10,
    page: currentPage,
    refetchData,
  });

  const fetchSearchedPendingAdvanceSalary = async () => {
    const response = await get({
      url: `api/v1/advance-salary/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setPendingAdvanceSalaryData(getValue(response, "advanceSalaries"));
  };

  useEffect(() => {
    if (!advanceSalaryLoading && allPendingAdvanceSalariesData) {
      setPendingAdvanceSalaryData(
        getValue(allPendingAdvanceSalariesData, "advanceSalaries")
      );
    }
  }, [allPendingAdvanceSalariesData, advanceSalaryLoading]);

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
      fetchSearchedPendingAdvanceSalary();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const { mutateAsync: deleteClient, isPending: isDeleting } = useDeleteLeave();
  const { mutateAsync: updateStatus, isPending: isStatusUpdating } =
    useUpdateAdvanceSalaryStatus();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "REQUESTED DATE" },
    { title: "REQUESTED AMOUNT" },
    { title: "STATUS" },
  ];

  const methods = useForm();

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/advance-salary` });
    exportToCSV(
      getValue(data, "advanceSalaries.results"),
      "Advance Salaries Data"
    );
  };

  const onCloseClick = () => {
    setVisible(false);
    setApproveModal(false);
    setRejectModal(false);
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

  const onApproveClick = (id: string, status: number) => {
    setAmount(status);
    setId(id);
    setApproveModal(true);
  };

  const onRejectClick = (id: string, status: string) => {
    setStatus(status);
    setId(id);
    setRejectModal(true);
  };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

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

  const onClickApproveReject = async () => {
    try {
      let updatedStatus = "pending";

      if (status === "pending") {
        updatedStatus = "approved";
      } else if (status === "approved") {
        updatedStatus = "rejected";
      }

      const response = await updateStatus({
        id: id,
        body: { status: updatedStatus },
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
          onAddBtnClick={() => setRequestSalary(true)}
          showButton={true}
          buttonName="Request Advance Salary"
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
          tableCheckedData={getValue(pendingAdvanceSalary, "results", [])}
          showAction={false}
          tableData={
            <AdvanceSalaryTable
              data={getValue(pendingAdvanceSalary, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={() => {}}
              onApprove={onApproveClick}
              onReject={onRejectClick}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={
            pendingAdvanceSalary && getValue(pendingAdvanceSalary, "totalPages")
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

      <ApproveSalaryModal
        visible={approveModal}
        onClose={onCloseClick}
        setVisible={setApproveModal}
        title={"Approve Salary Request "}
        id={id}
        requestedAmount={amount}
        methods={methods}
      />

      <RejectModal
        visible={rejectModal}
        onClose={onCloseClick}
        setVisible={setRejectModal}
        isPending={isStatusUpdating}
        handleDelete={onClickApproveReject}
        title="Reject Salary Request"
      />
      <RequestAdvanceSalary
        setVisible={setRequestSalary}
        visible={requestSalary}
        onClose={() => setRequestSalary(false)}
        title="Request Advance Salary"
      />
    </>
  );
};

export default AdvanceSalaryRequest;
