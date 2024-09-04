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
import { useDeleteRoles, useGetAllRoles } from "../../hooks/role.hook";
import AddRoleModal from "../../components/modal/role/AddRole";
import RoleTable from "../../components/table/roles/RoleTable";
import UpdateRoleModal from "../../components/modal/role/UpdateRoleModal";
import { useNavigate } from "react-router-dom";
import PATH from "../../constants/path";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";

const Role = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [totalPage, setTotalPage] = useState<number>(1);
  const { data: allRolesData } = useGetAllRoles({
    limit: 10,
    page: totalPage,
    search: {
      query: searchQuery,
    },
  });
  const { mutateAsync: deleteRoles, isPending: isDeleting } = useDeleteRoles();

  const methods = useForm();
  const navigate = useNavigate();

  const Header: TableHeader[] = [{ title: "NAME" }];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/role` });
    exportToCSV(getValue(data, "roles.results"), "Roles Data");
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
    navigate(`${PATH.addRoles}`);
  };
  const onEditClick = (id: string) => {
    setId(id);
    // setUpdateModal(true);
    navigate(`${PATH.updateRoles}/${id}`);
  };
  // const onViewClick = (id: string) => {
  //   /* navigate(`${PATH.employeedetail}/${id}`); */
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
      const response = await deleteRoles({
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
    setTotalPage(currentPage);
  };

  return (
    <>
      <div className="px-8">
        <Heading heading={"Roles"} />
        <CommonFilter
          searchPlaceHolder={""}
          showExportButton
          onExportButton={onExport}
          showButton={true}
          onAddBtnClick={onAddBtnClick}
          buttonName="Add Roles"
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_ROLE, PERMISSION.CREATE_ROLE]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(allRolesData, "roles.results") || []}
          tableData={
            <RoleTable
              data={getValue(allRolesData, "roles.results") || []}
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
          total={allRolesData && getValue(allRolesData, "roles.totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Roles"
      />
      <AddRoleModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Roles"}
        id={id}
      />
      <UpdateRoleModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Role"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default Role;
