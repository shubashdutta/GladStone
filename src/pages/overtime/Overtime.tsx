import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { useForm } from "react-hook-form";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import { PERMISSION } from "../../config/permissions.config";
import { exportToCSV } from "../../utils/export";
import AddOvertimeModal from "./modal/AddOvertimeModal";
import {
  useDeleteOvertime,
  useGetAllOvertime,
} from "../../hooks/overtime/overtime.hook";
import { useAuthContext } from "../../hooks/contextConsumer.hook";
import OvertimeTable from "./partial/OvertimeTable";
import UpdateOvertimeModal from "./modal/UpdateOvertimeModal";

const Overtime = () => {
  const { globalClient, globalWorkstation } = useAuthContext();
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { data: allOvertimeData, isFetching: overtimeFetching } =
    useGetAllOvertime({
      limit: 10,
      page: currentPage,

      filter: {
        client: globalClient,
        workStation: globalWorkstation,
      },
      search: searchQuery,
    });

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

  const { mutateAsync: deleteOvertime, isPending: isDeleting } =
    useDeleteOvertime();

  const methods = useForm();

  const Header: TableHeader[] = [{ title: "OVERTIME NAME" }, { title: "RATE" }];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    exportToCSV(getValue(allOvertimeData, "shifts.results"), "Shifts Data");
  };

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
  // const onViewClick = (id: string) => {
  //   /* navigate(`${PATH.employeedetail}/${id}`); */
  // };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const onClientDelete = async () => {
    try {
      const response = await deleteOvertime({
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
    setCurrentPage(currentPage);
  };

  return (
    <>
      <div className="px-8">
        <Heading heading={"OverTime"} />
        <CommonFilter
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add OverTime"
          showSearch={true}
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_SHIFT, PERMISSION.CREATE_SHIFT]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={false}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(allOvertimeData, "shifts.results", [])}
          tableData={
            <OvertimeTable
              isFetching={overtimeFetching}
              data={getValue(allOvertimeData, "shifts.results", [])}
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
            allOvertimeData &&
            getValue(allOvertimeData, "allOvertimeData.shifts.totalPages")
          }
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Overtime"
      />
      <AddOvertimeModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Overtime"}
        id={clientId}
      />

      <UpdateOvertimeModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Overtime"}
        id={clientId}
        methods={methods}
      />
    </>
  );
};

export default Overtime;
