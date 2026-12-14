import { useRef, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { IoCloseSharp } from "react-icons/io5";
import Button from "@/components/custom/Custombutton";
import InputTitle from "@/components/custom/InputTitle";
import CustomInput from "@/components/form/custom/CustomInput";
import { useGetAllVendor } from "@/hooks/company/vendor.hook";
import { useGetVendorBranch } from "@/hooks/vendorBranch.hook";
import {
  useCreateVendorPayment,
  useUpdateVendorPayment,
} from "@/hooks/vendorPayment.hook";
import { useClickOutside } from "@/hooks/useClickOutside";
import Transition from "@/lib/Transition";
import { getValue } from "@/utils/object";
import { showErrorMessage, showSuccessMessage } from "@/utils/toast";
import type { VendorPayment } from "@/service/venderPayment.service";

interface Props {
  visible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  onClose: () => void;
  payment?: VendorPayment;
}

interface PaymentForm {
  vendor: string;
  vendorBranch: string;
  salaryMonth: string;
  amount: string;
  paymentMethod: string;
  paymentDate: string;
  reference: string;
  status: string;
  remarks: string;
}

interface Option {
  _id: string;
  name: string;
}

interface Vendor {
  _id: string;
  companyName: string;
}

interface Branch {
  _id: string;
  branchName: string;
}

const fieldClass =
  "w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition";

const AddVendorPaymentModal: React.FC<Props> = ({
  visible,
  setVisible,
  onClose,
  payment,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);
  const [vendorPage, setVendorPage] = useState(1);
  const [branchPage, setBranchPage] = useState(1);
  const [selectedVendor, setSelectedVendor] = useState<Option | null>(
    payment?.vendor
      ? {
          _id: payment.vendor._id,
          name: payment.vendor.companyName || payment.vendor._id,
        }
      : null,
  );
  const [selectedBranch, setSelectedBranch] = useState<Option | null>(
    payment?.vendorBranch
      ? {
          _id: payment.vendorBranch._id,
          name: payment.vendorBranch.branchName || payment.vendorBranch._id,
        }
      : null,
  );
  const methods = useForm<PaymentForm>({
    defaultValues: {
      vendor: payment?.vendor?._id ?? "",
      vendorBranch: payment?.vendorBranch?._id ?? "",
      salaryMonth: payment?.salaryMonth?.slice(0, 10) ?? "",
      amount: payment?.amount?.toString() ?? "",
      paymentMethod: payment?.paymentMethod ?? "",
      paymentDate: payment?.paymentDate?.slice(0, 10) ?? "",
      reference: payment?.reference ?? "",
      status: payment?.status ?? "",
      remarks: payment?.remarks ?? "",
    },
  });
  const vendorId = methods.watch("vendor");
  const vendorBranchId = methods.watch("vendorBranch");
  const vendors = useGetAllVendor();
  const branches = useGetVendorBranch();
  const { mutateAsync: createPayment, isPending: isCreating } =
    useCreateVendorPayment();
  const { mutateAsync: updatePayment, isPending: isUpdating } =
    useUpdateVendorPayment();
  const isPending = isCreating || isUpdating;
  useClickOutside(modalContent, visible, (nextVisible) => {
    if (!isPending) setVisible(nextVisible);
  });
  const title = payment ? "Update Vendor Payment" : "Add Vendor Payment";
  const vendorResults: Vendor[] = vendors.data?.vendors?.results ?? [];
  const branchResults: Branch[] = branches.data?.vendorBranches?.results ?? [];
  const vendorPages: number = vendors.data?.vendors?.totalPages ?? 1;
  const branchPages: number = branches.data?.vendorBranches?.totalPages ?? 1;

  const submit = methods.handleSubmit(async (data) => {
    const amount = Number(data.amount);
    if (!data.amount.trim() || !Number.isFinite(amount)) {
      showErrorMessage("Enter a valid payment amount.");
      return;
    }

    try {
      const payload = {
        ...data,
        amount,
      };
      const response = payment
        ? await updatePayment({ id: payment._id, payload })
        : await createPayment(payload);
      showSuccessMessage(
        getValue(response, "message") ||
          (payment ? "Vendor payment updated." : "Vendor payment created."),
      );
      onClose();
    } catch (error) {
      showErrorMessage(
        getValue(error, "message") ||
          (payment
            ? "Could not update vendor payment."
            : "Could not create vendor payment."),
      );
    }
  });

  return (
    <>
      <Transition
        className="fixed inset-0 bg-slate-900 bg-opacity-30 z-50 transition-opacity"
        show={visible}
        appear
        enter="transition ease-out duration-200"
        enterStart="opacity-0"
        enterEnd="opacity-100"
        leave="transition ease-out duration-100"
        leaveStart="opacity-100"
        leaveEnd="opacity-0"
        aria-hidden="true"
      />
      <Transition
        className="fixed inset-0 z-[100] overflow-hidden flex items-start top-20 mb-4 justify-center px-4 sm:px-6"
        role="dialog"
        aria-modal="true"
        show={visible}
        appear
        enter="transition ease-in-out duration-200"
        enterStart="opacity-0 translate-y-4"
        enterEnd="opacity-100 translate-y-0"
        leave="transition ease-in-out duration-200"
        leaveStart="opacity-100 translate-y-0"
        leaveEnd="opacity-0 translate-y-4"
      >
        <div
          ref={modalContent}
          className="bg-white border border-transparent overflow-auto max-w-xl w-full max-h-full rounded shadow-lg"
        >
          <div className="relative bg-white rounded-lg shadow">
            <div className="flex items-start justify-between p-5 border-b rounded-t">
              <h3 className="text-xl font-semibold">{title}</h3>
              <button
                type="button"
                onClick={onClose}
                disabled={isPending}
                aria-label="Close"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5"
              >
                <IoCloseSharp className="text-3xl" />
              </button>
            </div>
            <FormProvider {...methods}>
              <form onSubmit={submit}>
                <div className="w-full flex flex-col gap-5 p-6">
                  <div>
                    <InputTitle title="Vendor" />
                    <select
                      {...methods.register("vendor", { required: true })}
                      value={vendorId}
                      className={fieldClass}
                      disabled={vendors.isLoading}
                      onChange={(event) => {
                        const vendor = vendorResults.find(
                          (item) => item._id === event.target.value,
                        );
                        setSelectedVendor(
                          vendor
                            ? { _id: vendor._id, name: vendor.companyName }
                            : null,
                        );
                        methods.setValue("vendor", event.target.value);
                        methods.setValue("vendorBranch", "");
                        setSelectedBranch(null);
                        setBranchPage(1);
                      }}
                    >
                      <option value="">Select vendor</option>
                      {selectedVendor &&
                        !vendorResults.some(
                          (item) => item._id === selectedVendor._id,
                        ) && (
                          <option value={selectedVendor._id}>
                            {selectedVendor.name}
                          </option>
                        )}
                      {vendorResults.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.companyName}
                        </option>
                      ))}
                    </select>
                    {methods.formState.errors.vendor && (
                      <p className="text-sm text-red-600">Select a vendor.</p>
                    )}
                    {vendors.isError && (
                      <p className="text-sm text-red-600">
                        Unable to load vendors.
                      </p>
                    )}
                  </div>
                  <div>
                    <InputTitle title="Vendor Branch" />
                    <select
                      {...methods.register("vendorBranch", { required: true })}
                      value={vendorBranchId}
                      className={fieldClass}
                      disabled={!vendorId || branches.isLoading}
                      onChange={(event) => {
                        const branch = branchResults.find(
                          (item) => item._id === event.target.value,
                        );
                        setSelectedBranch(
                          branch
                            ? { _id: branch._id, name: branch.branchName }
                            : null,
                        );
                        methods.setValue("vendorBranch", event.target.value);
                      }}
                    >
                      <option value="">Select vendor branch</option>
                      {selectedBranch &&
                        !branchResults.some(
                          (item) => item._id === selectedBranch._id,
                        ) && (
                          <option value={selectedBranch._id}>
                            {selectedBranch.name}
                          </option>
                        )}
                      {branchResults.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.branchName}
                        </option>
                      ))}
                    </select>
                    {methods.formState.errors.vendorBranch && (
                      <p className="text-sm text-red-600">
                        Select a vendor branch.
                      </p>
                    )}
                  </div>
                  <div>
                    <InputTitle title="Salary Month" />
                    <CustomInput
                      type="date"
                      name="salaryMonth"
                      placeHolder="Salary Month"
                    />
                  </div>
                  <div>
                    <InputTitle title="Amount" />
                    <input
                      className={fieldClass}
                      type="number"
                      step="any"
                      {...methods.register("amount")}
                    />
                  </div>
                  <div>
                    <InputTitle title="Payment Method" />
                    <CustomInput
                      type="text"
                      name="paymentMethod"
                      placeHolder="e.g. bank_transfer"
                    />
                  </div>
                  <div>
                    <InputTitle title="Payment Date" />
                    <CustomInput
                      type="date"
                      name="paymentDate"
                      placeHolder="Payment Date"
                    />
                  </div>
                  <div>
                    <InputTitle title="Reference" />
                    <CustomInput
                      type="text"
                      name="reference"
                      placeHolder="Reference"
                    />
                  </div>
                  <div>
                    <InputTitle title="Status" />
                    <CustomInput
                      type="text"
                      name="status"
                      placeHolder="e.g. received"
                    />
                  </div>
                  <div>
                    <InputTitle title="Remarks" />
                    <CustomInput
                      type="text"
                      name="remarks"
                      placeHolder="Remarks"
                    />
                  </div>
                </div>
                <div className="items-center p-6 border-t border-gray-200 rounded-b">
                  <Button
                    title={title}
                    type="submit"
                    styles="bg-indigo-500 hover:bg-indigo-600 w-full text-white"
                    disabled={
                      isPending ||
                      vendors.isLoading ||
                      (Boolean(vendorId) && branches.isLoading)
                    }
                  />
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </Transition>
    </>
  );
};

export default AddVendorPaymentModal;
