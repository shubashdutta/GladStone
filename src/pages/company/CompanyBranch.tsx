import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import { getValue } from "../../utils/object";
import { useForm } from "react-hook-form";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import {
  useDeleteCompanyBranch,
  useGetAllCompanyBranch,
} from "../../hooks/company.hook";
import AddCompanyBranchModal from "../../components/modal/company/companyList/branch/AddCompanyBranchModel";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet, useNavigate } from "react-router-dom";
import PATH from "../../constants/path";
import CompanyBranchTable from "../../components/table/company/branch/CompanyBranchTable";
import UpdateCompanyBranchModal from "../../components/modal/company/companyList/branch/UpdateCompanyBranchModel";
import DeleteModal from "../../components/modal/DeleteModal";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";

const Branch = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [branchVisible, setBranchVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [companyBranchData, setCompanyBranchData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allCompanyBranchesData, isLoading: companyBranchesLoading } =
    useGetAllCompanyBranch({
      limit: 10,
      page: currentPage,
      refetchData,
    });

  const fetchSearchedCompanyBranch = async () => {
    const response = await get({
      url: `api/v1/company/branch/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setCompanyBranchData(getValue(response, "companyBranches"));
  };

  useEffect(() => {
    if (!companyBranchesLoading && allCompanyBranchesData) {
      setCompanyBranchData(getValue(allCompanyBranchesData, "companyBranches"));
    }
  }, [allCompanyBranchesData, companyBranchesLoading]);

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
      fetchSearchedCompanyBranch();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const { mutateAsync: deleteBranch, isPending: isDeleting } =
    useDeleteCompanyBranch();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "COMPANY NAME" },
    { title: "BRANCH NAME" },
    { title: "ADDRESS" },
    { title: "TAX NUMBER" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onCloseClick = () => {
    setVisible(false);
    setBranchVisible(false);
    setDeleteVisible(false);
  };
  const onDeleteClick = async (id: string) => {
    setDeleteVisible(true);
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
    navigate(`${PATH.companyBranchDetails}/${id}`);
  };

  const onClientDelete = async () => {
    try {
      const response = await deleteBranch({
        id: id,
      });
      showSuccessMessage(getValue(response, "message"));
      setDeleteVisible(false);
    } catch (error) {
      showErrorMessage(getValue(error, "message"));
    }
  };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };

  const pages = [
    { name: "Company", path: `${PATH.company}` },
    { name: "Branch", path: `${PATH.companyBranch}` },
  ];

  const exportHeaders = [
    { label: "COMPANY NAME	", key: "company" },
    { label: "BRANCH NAME", key: "branchName" },
    { label: "BRANCH EMAIL", key: "branchEmail" },
    { label: "BRANCH CONTACT NO ", key: "branchPhoneNumber" },
    { label: "BRANCH AREA", key: "area" },
    { label: "CONTACT PERSON NAME", key: "contactPersonName" },
  ];
  const exportDate = allCompanyBranchesData?.companyBranches?.results || [];
  const filteredData = exportDate?.filter((item: any) =>
    checkedBoxes.includes(item._id)
  );

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <Heading heading={"Branch"} />
        <CommonFilter
          showSearch
          showCSV={true}
          headers={exportHeaders}
          updated={filteredData}
          fileName="Branch Data"
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Branch"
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
          tableCheckedData={getValue(companyBranchData, "results", [])}
          tableData={
            <CompanyBranchTable
              data={getValue(companyBranchData, "results", [])}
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
          total={companyBranchData && getValue(companyBranchData, "totalPages")}
        />
      </div>

      <AddCompanyBranchModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        title={"Add Branch"}
      />
      <UpdateCompanyBranchModal
        visible={branchVisible}
        onClose={onCloseClick}
        setVisible={setBranchVisible}
        title={"Update Branch"}
        id={id}
        methods={methods}
      />
      <DeleteModal
        visible={deleteVisible}
        onClose={onCloseClick}
        setVisible={setDeleteVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Branch"
      />
    </>
  );
};

export default Branch;
