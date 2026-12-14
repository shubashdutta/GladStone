import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import CommonFilter from "@/components/filter/CommonFilter";
import BaseTable from "@/components/table/BaseTable";
import Heading from "@/components/table/Heading";
import CustomPaginationTab from "@/components/tabs/CustomPaginationTab";
import AddVendorPaymentModal from "@/components/modal/company/vendor/AddVendorPaymentModal";
import DeleteModal from "@/components/modal/DeleteModal";
import {
  useDeleteVendorPayment,
  useGetVendorPayments,
} from "@/hooks/vendorPayment.hook";
import { PERMISSION } from "@/config/permissions.config";
import PATH from "@/constants/path";
import type { VendorPayment } from "@/service/venderPayment.service";
import { getValue } from "@/utils/object";
import { showErrorMessage, showSuccessMessage } from "@/utils/toast";
import VendorPaymentTable from "./table/VendorPaymentTable";

const noPayments: VendorPayment[] = [];

const headers = [
  { title: "VENDOR" },
  { title: "BRANCH" },
  { title: "SALARY MONTH" },
  { title: "AMOUNT" },
  { title: "PAYMENT METHOD" },
  { title: "PAYMENT DATE" },
  { title: "REFERENCE" },
  { title: "STATUS" },
  { title: "RECEIVED BY" },
  { title: "REMARKS" },
];

const exportHeaders = [
  { label: "VENDOR", key: "vendor.companyName" },
  { label: "BRANCH", key: "vendorBranch.branchName" },
  { label: "SALARY MONTH", key: "salaryMonth" },
  { label: "AMOUNT", key: "amount" },
  { label: "PAYMENT METHOD", key: "paymentMethod" },
  { label: "PAYMENT DATE", key: "paymentDate" },
  { label: "REFERENCE", key: "reference" },
  { label: "STATUS", key: "status" },
  { label: "RECEIVED BY", key: "receivedByName" },
  { label: "REMARKS", key: "remarks" },
];

const VendorPayment = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);
  const [editPayment, setEditPayment] = useState<VendorPayment | null>(null);
  const [deleteId, setDeleteId] = useState("");
  const { data, isLoading, isError } = useGetVendorPayments();
  const { mutateAsync: deletePayment, isPending: isDeleting } =
    useDeleteVendorPayment();
  const navigate = useNavigate();
  const payments = data?.vendorPayments.results ?? noPayments;
  const selectedPayments = payments.filter((payment) =>
    checkedBoxes.includes(payment._id),
  );
  useEffect(() => {
    setMasterChecked(
      payments.length > 0 &&
        payments.every((payment) => checkedBoxes.includes(payment._id)),
    );
  }, [payments, checkedBoxes]);
  const pages = [
    { name: "Vendor", path: PATH.vendor },
    { name: "Branch", path: PATH.vendorBranch },
    { name: "Payment", path: PATH.vendorPayment },
  ];

  const onEditClick = (id: string) => {
    const payment = payments.find((item) => item._id === id);
    if (
      !payment?.vendor?._id ||
      !payment.vendorBranch?._id ||
      typeof payment.amount !== "number" ||
      typeof payment.salaryMonth !== "string" ||
      typeof payment.paymentDate !== "string" ||
      typeof payment.paymentMethod !== "string" ||
      typeof payment.reference !== "string" ||
      typeof payment.status !== "string" ||
      typeof payment.remarks !== "string"
    ) {
      showErrorMessage("Payment details are incomplete and cannot be edited.");
      return;
    }
    setEditPayment(payment);
  };

  const onDeleteConfirm = async () => {
    if (!deleteId) {
      showErrorMessage("Select a vendor payment to delete.");
      return;
    }
    try {
      const response = await deletePayment(deleteId);
      showSuccessMessage(
        getValue(response, "message") || "Vendor payment deleted.",
      );
      setCheckedBoxes((checked) => checked.filter((id) => id !== deleteId));
      setDeleteId("");
    } catch (error) {
      showErrorMessage(
        getValue(error, "message") || "Could not delete vendor payment.",
      );
    }
  };

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <Heading heading="Vendor Payment" />
        <CommonFilter
          showWorkstation={false}
          showButton
          showCSV
          updated={selectedPayments}
          headers={exportHeaders}
          fileName="Vendor Payments"
          searchPlaceHolder="Search ..."
          buttonName="Add Vendor Payment"
          onAddBtnClick={() => setModalVisible(true)}
          permissions={[PERMISSION.MANAGE_VENDOR, PERMISSION.CREATE_VENDOR]}
        />
        {isLoading && <p className="p-5">Loading vendor payments...</p>}
        {isError && (
          <p className="p-5 text-red-600">Unable to load vendor payments.</p>
        )}
        {!isLoading && !isError && data && (
          <>
            <BaseTable
              showCheckBox
              showOrder={false}
              showAction
              masterChecked={masterChecked}
              tableHeaders={headers}
              checkedBoxes={checkedBoxes}
              setMasterChecked={setMasterChecked}
              setCheckedBoxes={setCheckedBoxes}
              tableCheckedData={payments}
              tableData={
                <VendorPaymentTable
                  data={payments}
                  checkedBoxes={checkedBoxes}
                  onView={(id) =>
                    navigate(`${PATH.vendorPaymentDetails}/${id}`, {
                      state: {
                        payment: payments.find((item) => item._id === id),
                      },
                    })
                  }
                  onEdit={onEditClick}
                  onDelete={setDeleteId}
                />
              }
            />
            {data.vendorPayments.totalPages > 1 && (
              <p className="py-3 text-sm text-gray-600">
                Showing page {data.vendorPayments.currentPage} of{" "}
                {data.vendorPayments.totalPages}.
              </p>
            )}
          </>
        )}
      </div>
      {modalVisible && (
        <AddVendorPaymentModal
          visible={modalVisible}
          setVisible={setModalVisible}
          onClose={() => setModalVisible(false)}
        />
      )}
      {editPayment && (
        <AddVendorPaymentModal
          visible
          payment={editPayment}
          setVisible={(value) => {
            if (value === false) setEditPayment(null);
          }}
          onClose={() => setEditPayment(null)}
        />
      )}
      <DeleteModal
        visible={Boolean(deleteId)}
        onClose={() => {
          if (!isDeleting) setDeleteId("");
        }}
        setVisible={(value) => {
          if (value === false && !isDeleting) setDeleteId("");
        }}
        isPending={isDeleting}
        handleDelete={onDeleteConfirm}
        title="Delete Vendor Payment"
      />
    </>
  );
};

export default VendorPayment;
