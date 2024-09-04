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
import { useDeleteTawjeeh, useGetAllTawjeehs } from "../../hooks/tawjeeh.hook";
import TawjeehTable from "../../components/table/resources/TawjeehTable";
import AddTawjheeModal from "../../components/modal/resource/tawjeeh/AddTawjeehModal";
import UpdateTawjheeModal from "../../components/modal/resource/tawjeeh/UpdateTawjeehModal";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";

const Tawjeeh = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [tawjeehData, setTawjeehData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allTawjeehsData, isLoading: tawjeehLoading } =
    useGetAllTawjeehs({
      limit: 10,
      page: currentPage,
      refetchData,
    });

  const fetchSearchedTawjeehs = async () => {
    const response = await get({
      url: `api/v1/tawjeeh/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setTawjeehData(getValue(response, "tawjeehs"));
  };

  useEffect(() => {
    if (!tawjeehLoading && allTawjeehsData) {
      setTawjeehData(getValue(allTawjeehsData, "tawjeehs"));
    }
  }, [allTawjeehsData, tawjeehLoading]);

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
      fetchSearchedTawjeehs();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const { mutateAsync: deleteTawjeeh, isPending: isDeleting } =
    useDeleteTawjeeh();

  const methods = useForm();

  const Header: TableHeader[] = [{ title: "EMPLOYEE" }, { title: "DATE" }];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/tawjeeh` });
    exportToCSV(getValue(data, "tawjeehs.results"), "Tawjeehs Data");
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

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const onClientDelete = async () => {
    try {
      const response = await deleteTawjeeh({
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

  return (
    <>
      <div className="px-8">
        <Heading heading={"Tawjeehs"} />
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Tawjeeh"
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_TAWJEEH, PERMISSION.CREATE_TAWJEEH]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(tawjeehData, "results", [])}
          tableData={
            <TawjeehTable
              data={getValue(tawjeehData, "results", [])}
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
          total={tawjeehData && getValue(tawjeehData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Tawjeeh"
      />
      <AddTawjheeModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Tawjeeh"}
      />
      <UpdateTawjheeModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Tawjeeh"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default Tawjeeh;
