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
import { useDeleteSupervisor } from "../../hooks/supervisor/supervisor.hook";
import Loader from "../../utils/loader/Loader";
import AddFineModal from "./modal/AddFineModal";
import UpdateFineModal from "./modal/UpdateFineModal";
import { useGetAllFine } from "../../hooks/overtime/Fine.hook";
import FineTable from "./partial/FineTable";

const Fine = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { data: allFineData, isFetching: supervisorFetching } = useGetAllFine({
    limit: 100,
    page: currentPage,
    searchQuery: searchQuery,
    // filter: {
    //   client: globalClient,
    //   workStation: globalWorkstation,
    // },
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
    { title: "AMOUNT" },
    { title: "REASON" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    exportToCSV(getValue(allFineData, "fines.results"), "Fine Data");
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
    { label: "Name", key: "name" },
    { label: "Role", key: "role.label" },
    { label: "Email", key: "email" },
  ];
  const exportData = allFineData?.fines?.results || [];
  const filterData = exportData?.filter((item: any) =>
    checkedBoxes.includes(item._id)
  );
  return (
    <>
      <div className="px-8">
        <Heading heading={"Fine"} />
        <CommonFilter
          showSearch
          updated={filterData}
          headers={exportHeaders}
          fileName="Fine Data"
          showCSV={true}
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Fine"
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
              tableCheckedData={getValue(allFineData, "fines.results", [])}
              tableData={
                <FineTable
                  isFetching={supervisorFetching}
                  data={getValue(allFineData, "fines.results", [])}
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
          total={allFineData && getValue(allFineData, "fines.totalPages")}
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
      <AddFineModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Fine"}
      />
      <UpdateFineModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Fine"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default Fine;
