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
import {
  useDeleteSupervisor,
  useGetAllSupervisors,
} from "../../hooks/supervisor/supervisor.hook";
import { useAuthContext } from "../../hooks/contextConsumer.hook";
import SupervisorTable from "./partial/SupervisorTable";
import UpdateSupervisorModal from "./modal/UpdateSupervisorModal";
import AddSuperVisorModal from "./modal/AddSupervisorModal";
import Loader from "../../utils/loader/Loader";

const Supervisor = () => {
  const { globalClient, globalWorkstation } = useAuthContext();
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { data: allSupervisorData, isFetching: supervisorFetching } =
    useGetAllSupervisors({
      limit: 100,
      page: currentPage,
      searchQuery: searchQuery,
      filter: {
        client: globalClient,
        workStation: globalWorkstation,
      },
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

  const { mutateAsync: deleteSupervisor, isPending: isDeleting } =
    useDeleteSupervisor();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "EMAIL" },
    { title: "CLIENT" },
    { title: "WORKSTATION" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    exportToCSV(
      getValue(allSupervisorData, "supervisors.results"),
      "Supervisors Data"
    );
  };

  const onCloseClick = () => {
    setVisible(false);
    setModalVisible(false);
    setUpdateModal(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setId(id);
  };
  const onAddBtnClick = () => {
    setModalVisible(true);
  };
  const onEditClick = (id: string) => {
    setId(id);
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
      const response = await deleteSupervisor({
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

  const exportHeaders = [
    { label: "NAME", key: "name" },
    { label: "EMAIL", key: "email" },
    { label: "CLIENT", key: "client.name" },
    { label: "WORKSTATION", key: "workStation.name" },
  ];
  const exportData = allSupervisorData?.supervisors?.results || [];
  const filterData = exportData?.filter((item: any) =>
    checkedBoxes.includes(item._id)
  );
  return (
    <>
      <div className="px-8">
        <Heading heading={"supervisor"} />
        <CommonFilter
          showSearch
          updated={filterData}
          headers={exportHeaders}
          fileName="Supervisor Data"
          showCSV={true}
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add supervisor"
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_STAFF, PERMISSION.CREATE_STAFF]}
        />
        {supervisorFetching ? (
          <Loader />
        ) : (
          <>
            {" "}
            <BaseTable
              showCheckBox={true}
              showOrder={true}
              masterChecked={masterChecked}
              tableHeaders={Header}
              checkedBoxes={checkedBoxes}
              setMasterChecked={setMasterChecked}
              setCheckedBoxes={setCheckedBoxes}
              tableCheckedData={getValue(
                allSupervisorData,
                "supervisors.results",
                []
              )}
              tableData={
                <SupervisorTable
                  isFetching={supervisorFetching}
                  data={getValue(allSupervisorData, "supervisors.results", [])}
                  checkedBoxes={checkedBoxes}
                  masterChecked={masterChecked}
                  onDelete={onDeleteClick}
                  onEdit={onEditClick}
                  onView={() => {}}
                />
              }
            />
          </>
        )}
        <Pagination
          handlePageChange={handlePageChange}
          total={
            allSupervisorData &&
            getValue(allSupervisorData, "supervisors.totalPages")
          }
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Staff"
      />
      <AddSuperVisorModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Supervisor"}
      />
      <UpdateSupervisorModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Staff"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default Supervisor;
