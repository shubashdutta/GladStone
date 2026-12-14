import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import PATH from "@/constants/path";
import { useGetVendorPaymentById } from "@/hooks/vendorPayment.hook";
import type { VendorPayment } from "@/service/venderPayment.service";

const VendorPaymentDetails = () => {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { data, isLoading, isError } = useGetVendorPaymentById(id);
  const routeState: unknown = state;
  const statePayment =
    typeof routeState === "object" &&
    routeState !== null &&
    "payment" in routeState &&
    typeof routeState.payment === "object" &&
    routeState.payment !== null &&
    "_id" in routeState.payment &&
    routeState.payment._id === id
      ? (routeState.payment as VendorPayment)
      : undefined;
  const payment = data ?? statePayment;

  const fields = payment
    ? [
        { label: "Vendor", value: payment.vendor?.companyName },
        { label: "Branch", value: payment.vendorBranch?.branchName },
        { label: "Salary Month", value: payment.salaryMonth?.slice(0, 10) },
        { label: "Amount", value: payment.amount },
        { label: "Payment Method", value: payment.paymentMethod },
        { label: "Payment Date", value: payment.paymentDate?.slice(0, 10) },
        { label: "Reference", value: payment.reference },
        { label: "Status", value: payment.status },
        { label: "Received By", value: payment.receivedByName },
        { label: "Remarks", value: payment.remarks },
      ]
    : [];

  return (
    <div className="space-y-6 px-8 py-6">
      <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
        <button
          type="button"
          onClick={() => navigate(PATH.vendorPayment)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50"
        >
          <FiArrowLeft /> Back
        </button>
        <h1 className="text-2xl font-bold text-slate-900">
          Vendor Payment Details
        </h1>
      </div>
      {isLoading && !payment && <p>Loading vendor payment...</p>}
      {(isError || !id) && (
        <p className="text-red-600">
          {payment
            ? "Unable to load the latest details. Showing the list data."
            : "Unable to load vendor payment details."}
        </p>
      )}
      {payment && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map((field) => (
            <div key={field.label} className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
              <div className="text-xs font-semibold uppercase text-slate-500">
                {field.label}
              </div>
              <p className="mt-1 break-words text-sm font-semibold text-slate-900">
                {field.value ?? "—"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VendorPaymentDetails;
