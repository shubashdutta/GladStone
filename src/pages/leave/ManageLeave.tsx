import { useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { useForm } from "react-hook-form";
import Pagination from "../../components/pagination/CustomPagination";
import PATH from "../../constants/path";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import {
  useDeleteLeave,
  useGetAllLeave,
} from "../../hooks/leave/leaveRequest.hook";
import ManageLeaveTable from "../../components/table/leave/ManageLeaveTable";
import AddLeaveModal from "../../components/modal/leave/AddLeaveModal";
import UpdateLeaveModal from "../../components/modal/leave/UpdateLeaveModal";
import { PERMISSION } from "../../config/permissions.config";
import { exportToCSV } from "../../utils/export";
import { get } from "../../api/client";

const ManageLeave = () => {
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  // const [searchValue, setSearchValue] = useState("");
  // const [searchQuery, setSearchQuery] = useState("");
  const [totalPage, setTotalPage] = useState<number>(1);
  const { data: allLeaveData } = useGetAllLeave({
    limit: 10,
    page: totalPage,
    refetchData: false,
  });

  console.log({ allLeaveData });
  const { mutateAsync: deleteClient, isPending: isDeleting } = useDeleteLeave();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "LEAVE TYPE" },
    { title: "DURATION" },
    { title: "IS PAID LEAVE" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);
  const onCloseClick = () => {
    setVisible(false);
    setModalVisible(false);
    setUpdateModal(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setClientId(id);
  };
  const onAddBtnClick = () => {
    setModalVisible(true);
  };
  const onEditClick = (id: string) => {
    setClientId(id);
    setUpdateModal(true);
  };

  const onExport = async () => {
    const data = await get({ url: `api/v1/leave` });
    exportToCSV(getValue(data, "leaves.results"), "Leave Data");
  };

  const onClientDelete = async () => {
    try {
      const response = await deleteClient({
        id: clientId,
      });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
    } catch (error) {
      showErrorMessage(getValue(error, "message"));
    }
  };

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setTotalPage(currentPage);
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
        <Heading heading={"Manage Leave"} />
        <CommonFilter
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Leave"
          onSearchChange={() => {}}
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
          tableCheckedData={getValue(allLeaveData, "leaves.results") || []}
          tableData={
            <ManageLeaveTable
              data={getValue(allLeaveData, "leaves.results") || []}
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
          total={allLeaveData && getValue(allLeaveData, "leaves.totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Leave"
      />
      <AddLeaveModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Leave"}
      />
      <UpdateLeaveModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Leave"}
        id={clientId}
        methods={methods}
      />
    </>
  );
};

export default ManageLeave;
