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
import {
  useDeleteVendor,
  useGetAllVendor,
} from "../../hooks/company/vendor.hook";
import AddVendorModal from "../../components/modal/company/vendor/AddVendorModal";
import UpdateVendorModal from "../../components/modal/company/vendor/UpdateVendorModal";
import { Outlet, useNavigate } from "react-router-dom";
import PATH from "../../constants/path";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import VendorTable from "./table/VendorTable";
import CustomPaginationTab from "@/components/tabs/CustomPaginationTab";

const Vendor = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [vendorData, setVendorData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allVendorsData, isLoading: vendorLoading } = useGetAllVendor({
    limit: 10,
    page: currentPage,
    refetchData,
  });

  const fetchSearchedVendors = async () => {
    const response = await get({
      url: `api/v1/vendor/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setVendorData(getValue(response, "vendors"));
  };

  useEffect(() => {
    if (!vendorLoading && allVendorsData) {
      setVendorData(getValue(allVendorsData, "vendors"));
    }
  }, [allVendorsData, vendorLoading]);

  useEffect(() => {
    const debounceSearchUser = debounceApi(
      () => setSearchQuery(searchValue),
      1000,
    );
    debounceSearchUser();

    return () => {
      debounceSearchUser.cancel();
    };
  }, [searchValue]);

  useEffect(() => {
    if (searchQuery) {
      fetchSearchedVendors();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteVendor();
  const navigate = useNavigate();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "COMPANY NAME" },
    { title: "CONTACT" },
    { title: "EMAIL." },
    { title: "ADDRESS" },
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
    navigate(`${PATH.vendordetails}/${id}`);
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

  const exportHeaders = [
    { label: "COMPANY NAME", key: "companyName" },
    { label: "CONTACT PERSON NAME", key: "contactPersonName" },
    { label: "COMPANY EMAIL", key: "companyEmail" },
    { label: "COMPANY PHONE NUMBER", key: "companyPhoneNumber" },
    { label: "ADDRESS", key: "area" },
  ];

  const exportData = allVendorsData?.vendors?.results || [];
  const filterData = exportData.filter((item: any) =>
    checkedBoxes.includes(item._id),
  );

  const pages = [
    { name: "Vendor", path: `${PATH.vendor}` },
    { name: "Branch", path: `${PATH.vendorBranch}` },
    { name: "Payment", path: `${PATH.vendorPayment}` },
  ];
  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <Heading heading={"Vendor"} />
        <CommonFilter
          showSearch
          showCSV={true}
          updated={filterData}
          headers={exportHeaders}
          showWorkstation={false}
          fileName="Vendors CSV"
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Vendor"
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_VENDOR, PERMISSION.CREATE_VENDOR]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={false}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(vendorData, "results", [])}
          tableData={
            <VendorTable
              data={getValue(vendorData, "results", [])}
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
          total={vendorData && getValue(vendorData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Vendor"
      />
      <AddVendorModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Vendor"}
      />
      <UpdateVendorModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Vendor"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default Vendor;
