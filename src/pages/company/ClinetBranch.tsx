import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import { getValue } from "../../utils/object";
import { useForm } from "react-hook-form";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet, useNavigate } from "react-router-dom";
import PATH from "../../constants/path";
import ClientBranchTable from "../../components/table/company/branch/ClinetBranchTable";
import { useGetAllClientBranch } from "../../hooks/client.hook";
import AddClientBranchModal from "../../components/modal/company/companyList/branch/AddClientBranchModal";
import UpdateClientBranchModal from "../../components/modal/company/companyList/branch/UpdateClientBranchModal";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";

const ClientBranch = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [branchVisible, setBranchVisible] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [clientBranch, setClientBranchData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allClientsData, isLoading: clientLoading } =
    useGetAllClientBranch({
      limit: 10,
      page: currentPage,
      refetchData,
    });

  const fetchSearchedClients = async () => {
    const response = await get({
      url: `api/v1/client/branch/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setClientBranchData(getValue(response, "clientBranches"));
  };

  useEffect(() => {
    if (!clientLoading && allClientsData) {
      setClientBranchData(getValue(allClientsData, "clientBranches"));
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

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "CLIENT NAME" },
    { title: "CLIENT BRANCH" },
    { title: "ADDRESS" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onCloseClick = () => {
    setVisible(false);
    setBranchVisible(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setId(id);
  };
  const onAddBtnClick = () => {
    setVisible(true);
  };
  const onEditClick = (id: string) => {
    setId(id);
    setBranchVisible(true);
  };
  const onViewClick = (id: string) => {
    navigate(`${PATH.clientBranchDetails}/${id}`);
  };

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

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };

  const pages = [
    { name: "Client", path: `${PATH.client}` },
    { name: "Branch", path: `${PATH.clientBranch}` },
  ];
  const exportHeaders = [
    {
      label: "CLIENT NAME",
      key: "client",
    },
    {
      label: "CLIENT BRANCH",
      key: "branchName",
    },
    {
      label: "CLIENT EMAIL",
      key: "branchEmail",
    },
    {
      label: "AREA",
      key: "area",
    },
  ];
  const exportData = allClientsData?.clientBranches?.results || [];
  const filterData = exportData.filter((item: any) =>
    checkedBoxes.includes(item._id)
  );
  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <Heading heading={"Branch"} />
        <CommonFilter
          headers={exportHeaders}
          updated={filterData}
          fileName="clientBranch"
          showCSV={true}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Branch"
          showSearch
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_CLIENT, PERMISSION.CREATE_CLIENT]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(clientBranch, "results", [])}
          tableData={
            <ClientBranchTable
              data={getValue(clientBranch, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={onViewClick}
              onAdd={onAddBtnClick}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={clientBranch && getValue(clientBranch, "totalPages")}
        />
      </div>

      <AddClientBranchModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        title={"Add Branch"}
      />
      <UpdateClientBranchModal
        visible={branchVisible}
        onClose={onCloseClick}
        setVisible={setBranchVisible}
        title={"Update Branch"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default ClientBranch;
