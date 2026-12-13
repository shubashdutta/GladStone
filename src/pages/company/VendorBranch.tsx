// import CommonFilter from "@/components/filter/CommonFilter";
// import CustomPaginationTab from "@/components/tabs/CustomPaginationTab";
// import { PERMISSION } from "@/config/permissions.config";
// import PATH from "@/constants/path";
// import { useGetAllVendor } from "@/hooks/company/vendor.hook";
// import React, { useState } from "react";
// import { Outlet } from "react-router-dom";
// import Heading from "../../components/table/Heading";
// import BaseTable from "@/components/table/BaseTable";
// import AddVendorBranchModal from "@/components/modal/company/vendor/AddVendorBranchModal";
// import { useGetVendorBranch } from "@/hooks/vendorBranch.hook";

// const VendorBranch = () => {
//   const [id, setId] = useState<string>("");
//   const [visible, setVisible] = useState(false);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [updateModal, setUpdateModal] = useState(false);
//   const [searchValue, setSearchValue] = useState("");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [currentPage, setCurrentPage] = useState<number>(1);
//   const [vendorData, setVendorData] = useState([]);
//   const [refetchData, setRefetchData] = useState(false);
//   const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
//   const { data: allVendorsData, isLoading: vendorLoading } = useGetVendorBranch(
//     {
//       limit: 10,
//       page: currentPage,
//     },
//   );
//   console.log("🚀 ~ VendorBranch ~ allVendorsData:", allVendorsData);
//   const exportData = allVendorsData?.vendors?.results || [];

//   const filterData = exportData.filter((item: any) =>
//     checkedBoxes.includes(item._id),
//   );
//   const pages = [
//     { name: "Vendor", path: `${PATH.vendor}` },
//     { name: "Branch", path: `${PATH.vendorBranch}` },
//   ];
//   const onAddBtnClick = () => {
//     setModalVisible(true);
//   };
//   const onSearchChange = (val: string) => {
//     setSearchValue(val);
//   };
//   const onCloseClick = () => {
//     setVisible(false);
//     setModalVisible(false);
//     setUpdateModal(false);
//   };

//   const exportHeaders = [
//     { label: "COMPANY NAME", key: "companyName" },
//     { label: "CONTACT PERSON NAME", key: "contactPersonName" },
//     { label: "COMPANY EMAIL", key: "companyEmail" },
//     { label: "COMPANY PHONE NUMBER", key: "companyPhoneNumber" },
//     { label: "ADDRESS", key: "area" },
//   ];
//   return (
//     <>
//       <CustomPaginationTab pages={pages} />
//       <Outlet />

//       <div className=" px-8">
//         <Heading heading={"Vendor Branch"} />
//         <CommonFilter
//           showSearch
//           showCSV={true}
//           updated={filterData}
//           headers={exportHeaders}
//           showWorkstation={false}
//           fileName="Vendors CSV"
//           searchPlaceHolder={"Search ..."}
//           onAddBtnClick={onAddBtnClick}
//           showButton={true}
//           buttonName="Add Vendor Branch"
//           onSearchChange={onSearchChange}
//           permissions={[PERMISSION.MANAGE_VENDOR, PERMISSION.CREATE_VENDOR]}
//         />

//         <AddVendorBranchModal
//           visible={modalVisible}
//           onClose={onCloseClick}
//           setVisible={setModalVisible}
//           title={"Add Vendor Branch"}
//         />
//       </div>
//     </>
//   );
// };

// export default VendorBranch;

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import {
  useDeleteVendorBranch,
  useGetVendorBranch,
} from "@/hooks/vendorBranch.hook";
import AddVendorBranchModal from "@/components/modal/company/vendor/AddVendorBranchModal";
import { Outlet, useNavigate } from "react-router-dom";
import PATH from "../../constants/path";
import { PERMISSION } from "../../config/permissions.config";
import CustomPaginationTab from "@/components/tabs/CustomPaginationTab";
import VendorBranchTable from "./table/VendorBranchTable";

const VendorBranch = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [branchData, setBranchData] = useState<any>(null);

  const { data: allBranchesData, isLoading: branchLoading } =
    useGetVendorBranch({
      limit: 10,
      page: currentPage,
      search: searchQuery,
    });

  useEffect(() => {
    if (!branchLoading && allBranchesData) {
      setBranchData(getValue(allBranchesData, "vendorBranches"));
    }
  }, [allBranchesData, branchLoading]);

  useEffect(() => {
    const debounceSearch = debounceApi(() => {
      setSearchQuery(searchValue.trim());
      setCurrentPage(1);
    }, 1000);
    debounceSearch();

    return () => {
      debounceSearch.cancel();
    };
  }, [searchValue]);

  const { mutateAsync: deleteBranch, isPending: isDeleting } =
    useDeleteVendorBranch();
  const navigate = useNavigate();

  const Header: TableHeader[] = [
    { title: "BRANCH NAME" },
    { title: "VENDOR COMPANY" },
    { title: "CONTACT" },
    { title: "EMAIL" },
    { title: "ADDRESS" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onCloseClick = () => {
    setVisible(false);
    setModalVisible(false);
    setUpdateModal(false);
    setId("");
  };

  const onDeleteClick = (branchId: string) => {
    setId(branchId);
    setVisible(true);
  };

  const onAddBtnClick = () => {
    setModalVisible(true);
  };

  const onEditClick = (branchId: string) => {
    setId(branchId);
    setUpdateModal(true);
  };

  const setUpdateModalVisible: Dispatch<SetStateAction<boolean>> = (
    nextVisible,
  ) => {
    const isVisible =
      typeof nextVisible === "function"
        ? nextVisible(updateModal)
        : nextVisible;
    setUpdateModal(isVisible);
    if (!isVisible) setId("");
  };

  const setDeleteModalVisible: Dispatch<SetStateAction<boolean>> = (
    nextVisible,
  ) => {
    const isVisible =
      typeof nextVisible === "function" ? nextVisible(visible) : nextVisible;
    setVisible(isVisible);
    if (!isVisible) setId("");
  };

  const onViewClick = (branchId: string) => {
    navigate(`${PATH.vendorBranchDetails}/${branchId}`);
  };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const onBranchDelete = async () => {
    if (!id) {
      showErrorMessage("Select a vendor branch to delete.");
      return;
    }

    const branchId = id;
    try {
      const response = await deleteBranch(branchId);
      showSuccessMessage(
        getValue(response, "message") || "Vendor branch deleted.",
      );
      setVisible(false);
      setId("");

      const nextCheckedBoxes = checkedBoxes.filter(
        (itemId) => itemId !== branchId,
      );
      setCheckedBoxes(nextCheckedBoxes);
      const remainingRows = rawResults.filter(
        (item: any) => item._id !== branchId,
      );
      setMasterChecked(
        remainingRows.length > 0 &&
          remainingRows.every((item: any) =>
            nextCheckedBoxes.includes(item._id),
          ),
      );
    } catch (error) {
      showErrorMessage(
        getValue(error, "message") || "Failed to delete vendor branch.",
      );
    }
  };

  const handlePageChange = (data: any) => {
    const nextPage = data.selected + 1;
    setCurrentPage(nextPage);
  };

  const exportHeaders = [
    { label: "BRANCH NAME", key: "branchName" },
    { label: "VENDOR COMPANY", key: "companyName" },
    { label: "CONTACT PERSON NAME", key: "contactPersonName" },
    { label: "BRANCH EMAIL", key: "branchEmail" },
    { label: "BRANCH PHONE NUMBER", key: "branchPhoneNumber" },
    { label: "ADDRESS", key: "area" },
  ];

  const rawResults = getValue<any[]>(branchData, "results", []);
  const exportData = rawResults.map((item: any) => ({
    ...item,
    companyName: item?.vendor?.companyName || "",
  }));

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
        <Heading heading={"Vendor Branch"} />
        <CommonFilter
          showSearch
          showCSV={true}
          updated={filterData}
          headers={exportHeaders}
          showWorkstation={false}
          fileName="Vendor Branches CSV"
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Vendor Branch"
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
          tableCheckedData={rawResults}
          tableData={
            <VendorBranchTable
              data={rawResults}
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
          total={branchData && getValue(branchData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setDeleteModalVisible}
        isPending={isDeleting}
        handleDelete={onBranchDelete}
        title="Delete Vendor Branch"
      />
      <AddVendorBranchModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Vendor Branch"}
      />
      {updateModal && (
        <AddVendorBranchModal
          visible={updateModal}
          branchId={id}
          onClose={onCloseClick}
          setVisible={setUpdateModalVisible}
          title={"Update Vendor Branch"}
        />
      )}
    </>
  );
};

export default VendorBranch;
