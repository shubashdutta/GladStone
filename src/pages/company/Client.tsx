import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import DeleteModal from "../../components/modal/DeleteModal";
import ClientTable from "../../components/table/dashboard/ClientTable";
import { useDeleteClient, useGetAllClient } from "../../hooks/client.hook";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import AddClientModal from "../../components/modal/clinet/AddClinetModal";
import UpdateClientModal from "../../components/modal/clinet/UpdateClinetModal";
import { useForm } from "react-hook-form";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import PATH from "../../constants/path";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";

const Client = () => {
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [clientData, setClientData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allClientsData, isLoading: clientLoading } = useGetAllClient({
    limit: 10,
    page: currentPage,
    refetchData,
  });

  const fetchSearchedClients = async () => {
    const response = await get({
      url: `api/v1/client/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });
    setClientData(getValue(response, "clients"));
  };

  useEffect(() => {
    if (!clientLoading && allClientsData) {
      setClientData(getValue(allClientsData, "clients"));
    }
  }, [allClientsData, clientLoading]);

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
      fetchSearchedClients();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);
  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteClient();
  const navigate = useNavigate();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "SUPPLIED MANPOWER" },
    { title: "PAY RATE/HR." },
    { title: "SALARY" },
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
  const onViewClick = (id: string) => {
    navigate(`${PATH.clientdetails}/${id}`);
  };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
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
    setCurrentPage(currentPage);
  };

  const pages = [
    { name: "Client", path: `${PATH.client}` },
    { name: "Branch", path: `${PATH.clientBranch}` },
  ];

  const exportHeaders = [
    { label: "NAME", key: "clientName" },
    { label: "SUPPLIED MANPOWER", key: "suppliedManPower" },
    { label: "PAY RATE/HR.", key: "payRate" },
    { label: "SALARY", key: "monthlySalary" },
    { label: "AREA", key: "area" },
  ];
  const exportData = allClientsData?.clients?.results || [];
  const filteredData = exportData?.filter((data: any) =>
    checkedBoxes.includes(data._id)
  );

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <Heading heading={"Client"} />
        <CommonFilter
          headers={exportHeaders}
          showCSV={true}
          fileName="Clients Data"
          updated={filteredData}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Client"
          showSearch
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_CLIENT, PERMISSION.CREATE_CLIENT]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={false}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(clientData, "results") || []}
          tableData={
            <ClientTable
              data={getValue(clientData, "results") || []}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={onViewClick}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={clientData && getValue(clientData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Client"
      />
      <AddClientModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Client"}
        id={clientId}
      />
      <UpdateClientModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Client"}
        id={clientId}
        methods={methods}
      />
    </>
  );
};

export default Client;
