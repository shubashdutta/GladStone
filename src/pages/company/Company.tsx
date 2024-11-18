import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { useForm } from "react-hook-form";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import { useDeleteCompany, useGetAllCompany } from "../../hooks/company.hook";
import AddCompanyModal from "../../components/modal/company/companyList/AddCompanyModal";
import UpdateCompanyModal from "../../components/modal/company/companyList/UpdateCompanyModal";
import CompanyTable from "../../components/table/company/CompanyTable";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import PATH from "../../constants/path";
import { useNavigate } from "react-router-dom";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";

const Company = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [companyData, setCompanyData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allCompaniesData, isLoading: companyLoading } =
    useGetAllCompany({
      limit: 50,
      page: currentPage,
      refetchData,
    });

  const fetchSearchedCompanies = async () => {
    const response = await get({
      url: `api/v1/company/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setCompanyData(getValue(response, "companies"));
  };

  useEffect(() => {
    if (!companyLoading && allCompaniesData) {
      setCompanyData(getValue(allCompaniesData, "companies"));
    }
  }, [allCompaniesData, companyLoading]);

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
      fetchSearchedCompanies();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteCompany();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "COMPANY NAME" },
    { title: "COMPANY TYPE" },
    { title: "ADDRESS" },
    { title: "TAX NUMBER" },
    { title: "CONTACT" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);
  const navigate = useNavigate();

  const exportHeaders = [
    { label: "COMPANY NAME", key: "companyName" },
    { label: "COMPANY TYPE", key: "type" },
    { label: "STATE", key: "state" },
    { label: "CITY", key: "city" },
    { label: "COMPANYCONTACT.NO", key: "companyPhoneNumber" },
  ];
  const exportData = allCompaniesData?.companies?.results || [];
  console.log({ exportData: exportData });
  const filteredData = exportData
    ? exportData?.filter((item: any) => checkedBoxes.includes(item._id))
    : exportData;

  const onExport = async () => {
    const data = await get({ url: `api/v1/company` });
    exportToCSV(getValue(data, "companies.results"), "Companies Data");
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
  const onViewClick = (id: string) => {
    navigate(`${PATH.companydetails}/${id}`);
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

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };

  const pages = [
    { name: "Company", path: `${PATH.company}` },
    { name: "Branch", path: `${PATH.companyBranch}` },
  ];

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <Heading heading={"Company"} />
        <CommonFilter
          showSearch
          showCSV={true}
          headers={exportHeaders}
          updated={filteredData}
          fileName="Company Data"
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Company"
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_COMPANY, PERMISSION.CREATE_COMPANY]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(companyData, "results", [])}
          tableData={
            <CompanyTable
              data={getValue(companyData, "results", [])}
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
          total={companyData && getValue(companyData, "totalPages")}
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

export default Company;
