import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { useForm } from "react-hook-form";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import AddCompanyModal from "../../components/modal/company/companyList/AddCompanyModal";
import UpdateCompanyModal from "../../components/modal/company/companyList/UpdateCompanyModal";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import PATH from "../../constants/path";
import {
  useDeleteLeave,
  useGetAllLeaveRequest,
  useUpdateLeaveStatus,
} from "../../hooks/leave/leaveRequest.hook";
import LeaveRequestTable from "../../components/table/leave/LeaveRequestTable";
import ApproveModal from "../../components/modal/ApproveModal";
import RejectModal from "../../components/modal/RejectModal";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";
import { useAuthContext } from "../../hooks/contextConsumer.hook";

const LeaveRequestApproved = () => {
  const { globalClient, globalWorkstation } = useAuthContext();
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [approveModal, setApproveModal] = useState(false);
  const [rejectModal, setRejectModal] = useState(false);
  const [status, setStatus] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [leaveRequestData, setLeaveRequestData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const {
    data: allLeaveRequestsData,
    isLoading: leaveRequestLoading,
    refetch: leaveRequestRefetch,
  } = useGetAllLeaveRequest({
    limit: 10,
    page: currentPage,
    refetchData,
    filter: {
      status: "approved",
      search: searchQuery,
      client: globalClient,
      workStation: globalWorkstation,
    },
  });

  const fetchSearchedLeaveRequests = async () => {
    const response = await get({
      url: `api/v1/leave/request/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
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
    leaveRequestRefetch;
    if (searchQuery) {
      fetchSearchedLeaveRequests();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, globalClient, globalWorkstation]);
  const { mutateAsync: deleteClient, isPending: isDeleting } = useDeleteLeave();
  const { mutateAsync: updateStatus, isPending: isStatusUpdating } =
    useUpdateLeaveStatus();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "LEAVE TYPE" },
    { title: "DURATION" },
    { title: "START DATE" },
    { title: "END DATE" },
    { title: "REASON" },

    // { title: "IS PAID LEAVE" },
    { title: "STATUS" },
  ];
  const navigate = useNavigate();
  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/leave/request` });
    exportToCSV(getValue(data, "leaveRequests.results"), "Leave Request Data");
  };

  const onCloseClick = () => {
    setVisible(false);
    setModalVisible(false);
    setUpdateModal(false);
    setApproveModal(false);
    setRejectModal(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setId(id);
  };

  const onEditClick = (id: string) => {
    setId(id);
    setUpdateModal(true);
  };
  const onViewClick = (id: string) => {
    navigate(`${PATH.leaverequestdetails}/${id}`);
  };

  const onApproveClick = (id: string, status: string) => {
    setStatus(status);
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

      if (status === "approved") {
        updatedStatus = "approved";
      } else if (status === "rejected") {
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
    { name: "Leave Request", path: `${PATH.leaveRequest}` },
    { name: "Leave  Approved", path: `${PATH.leaveRequestApproved}` },
    { name: "Leave  Rejected", path: `${PATH.leaveRequestRejected}` },
    // { name: "leave History", path: `${PATH.leaveHistory}` },
    { name: "Manage Leave", path: `${PATH.manageLeave}` },
    { name: "Leave Employee List", path: `${PATH.leaveEmployeelist}` },
  ];

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <Heading heading={"Leave Request"} />
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={() => {}}
          showButton={false}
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
          tableCheckedData={getValue(leaveRequestData, "results") || []}
          tableData={
            <LeaveRequestTable
              data={getValue(leaveRequestData, "results") || []}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={onViewClick}
              onApprove={onApproveClick}
              onReject={onRejectClick}
              showStatus={true}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={leaveRequestData && getValue(leaveRequestData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Company"
      />

      <ApproveModal
        visible={approveModal}
        onClose={onCloseClick}
        setVisible={setApproveModal}
        isPending={isStatusUpdating}
        handleDelete={onClickApproveReject}
        title="Approve Leave"
      />

      <RejectModal
        visible={rejectModal}
        onClose={onCloseClick}
        setVisible={setRejectModal}
        isPending={isStatusUpdating}
        handleDelete={onClickApproveReject}
        title="Reject Leave"
      />
      <AddCompanyModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Company"}
      />

      <UpdateCompanyModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Company"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default LeaveRequestApproved;
