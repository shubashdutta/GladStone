import { IoCloseSharp } from "react-icons/io5";
import { useEffect, useMemo, useRef, useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useClickOutside } from "../../../../hooks/useClickOutside";
import { getValue } from "../../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../../utils/toast";
import Transition from "../../../../lib/Transition";
import InputTitle from "../../../custom/InputTitle";
import CustomInput from "../../../form/custom/CustomInput";
import Button from "../../../custom/Custombutton";
import { useGetAllVendor } from "@/hooks/company/vendor.hook";
import {
  useCreateVendorBranch,
  useGetVendorBranchById,
  useUpdateVendorBranch,
} from "@/hooks/vendorBranch.hook";
import type { CreateVendorBranchPayload } from "@/service/vendorBranch.service";

interface VendorItem {
  _id: string;
  companyName: string;
}

interface AllVendorsResponse {
  success?: boolean;
  vendors?: {
    currentPage?: number;
    results?: VendorItem[];
  };
}

interface AddVendorBranchModalProps {
  visible: boolean;
  isPending?: boolean;
  vendorId?: string;
  branchId?: string;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  onSubmitBranch?: (payload: CreateVendorBranchPayload) => Promise<unknown>;
}

interface VendorBranchFormValues {
  vendor: string;
  branchName: string;
  branchEmail: string;
  branchPhoneNumber: string;
  contactPersonName: string;
  contactPersonMobile: string;
  state: string;
  city: string;
  street: string;
  area: string;
}

type VendorBranchRecord = Partial<Omit<VendorBranchFormValues, "vendor">> & {
  vendor?: string | VendorItem | null;
};

interface VendorBranchResponse {
  vendorBranch?: VendorBranchRecord;
}

const emptyFormValues: VendorBranchFormValues = {
  vendor: "",
  branchName: "",
  branchEmail: "",
  branchPhoneNumber: "",
  contactPersonName: "",
  contactPersonMobile: "",
  state: "",
  city: "",
  street: "",
  area: "",
};

const fieldSelectClass =
  "w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition";

const AddVendorBranchModal: React.FC<AddVendorBranchModalProps> = ({
  visible,
  isPending: externalPending = false,
  vendorId = "",
  branchId,
  onClose,
  setVisible,
  title,
  onSubmitBranch,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);
  useClickOutside(modalContent, visible, setVisible);
  const [currentPage] = useState<number>(1);

  const { data: allVendorsData, isLoading: vendorLoading } = useGetAllVendor({
    limit: 10,
    page: currentPage,
  });

  const vendorList = useMemo<VendorItem[]>(() => {
    const res = allVendorsData as AllVendorsResponse | undefined;
    return res?.vendors?.results ?? [];
  }, [allVendorsData]);

  const isUpdateMode = Boolean(branchId);
  const {
    data: branchResponse,
    isLoading: branchLoading,
    isError: branchError,
  } = useGetVendorBranchById(branchId ?? "");
  const branch = (branchResponse as VendorBranchResponse | undefined)
    ?.vendorBranch;

  const { mutateAsync: createVendorBranch, isPending: isCreating } =
    useCreateVendorBranch();
  const { mutateAsync: updateVendorBranch, isPending: isUpdating } =
    useUpdateVendorBranch();

  const isPending =
    externalPending ||
    isCreating ||
    isUpdating ||
    (isUpdateMode && branchLoading);

  const methods = useForm<VendorBranchFormValues>({
    defaultValues: { ...emptyFormValues, vendor: vendorId },
  });

  useEffect(() => {
    if (!visible || !isUpdateMode || !branch) {
      methods.reset({ ...emptyFormValues, vendor: visible ? vendorId : "" });
      return;
    }

    methods.reset({
      vendor:
        (typeof branch.vendor === "string"
          ? branch.vendor
          : branch.vendor?._id) ||
        vendorId,
      branchName: branch.branchName ?? "",
      branchEmail: branch.branchEmail ?? "",
      branchPhoneNumber: branch.branchPhoneNumber ?? "",
      contactPersonName: branch.contactPersonName ?? "",
      contactPersonMobile: branch.contactPersonMobile ?? "",
      state: branch.state ?? "",
      city: branch.city ?? "",
      street: branch.street ?? "",
      area: branch.area ?? "",
    });
  }, [visible, isUpdateMode, branch, vendorId, methods]);

  const onSubmit: SubmitHandler<VendorBranchFormValues> = async (data) => {
    try {
      const payload = {
        vendor: String(data.vendor ?? vendorId ?? "").trim(),
        branchName: String(data.branchName ?? "").trim(),
        branchEmail: String(data.branchEmail ?? "").trim(),
        branchPhoneNumber: String(data.branchPhoneNumber ?? "").trim(),
        contactPersonName: String(data.contactPersonName ?? "").trim(),
        contactPersonMobile: String(data.contactPersonMobile ?? "").trim(),
        state: String(data.state ?? "").trim(),
        city: String(data.city ?? "").trim(),
        street: String(data.street ?? "").trim(),
        area: String(data.area ?? "").trim(),
      };

      if (!payload.vendor) {
        showErrorMessage("Please select a vendor.");
        return;
      }

      let response: unknown;
      if (isUpdateMode) {
        if (!branchId || !branch) {
          showErrorMessage("Vendor branch details are not available to update.");
          return;
        }
        response = await updateVendorBranch({ id: branchId, payload });
      } else {
        response = onSubmitBranch
          ? await onSubmitBranch(payload)
          : await createVendorBranch(payload);
      }

      showSuccessMessage(
        getValue(response, "message") ||
          (isUpdateMode
            ? "Vendor branch updated."
            : "Vendor branch saved."),
      );
      methods.reset({ ...emptyFormValues, vendor: "" });
      onClose();
    } catch (err) {
      showErrorMessage(
        getValue(err, "message") ||
          (isUpdateMode
            ? "Could not update vendor branch."
            : "Could not save vendor branch."),
      );
    }
  };

  const branchVendor =
    branch && typeof branch.vendor !== "string" ? branch.vendor : undefined;
  const selectedVendorId =
    (branchVendor?._id ??
      (branch && typeof branch.vendor === "string" ? branch.vendor : "")) ||
    vendorId;
  const selectedVendorName =
    branchVendor?.companyName || selectedVendorId;
  const showSelectedVendor =
    Boolean(selectedVendorId) &&
    !vendorList.some((vendor) => vendor._id === selectedVendorId);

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
        id="vendor-branch"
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
            <div className="grid grid-cols-1 md:grid-cols-2 items-start justify-between p-5 border-b rounded-t">
              <h3 className="text-xl font-semibold">{title}</h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center"
                onClick={onClose}
              >
                <IoCloseSharp className="text-3xl" />
              </button>
            </div>

            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(onSubmit)}>
                <div className="w-full flex flex-col gap-5 p-6">
                  <div className="flex flex-col gap-5">
                    <div className="w-full">
                      <InputTitle title="Vendor" />
                      <select
                        {...methods.register("vendor")}
                        disabled={vendorLoading}
                        className={fieldSelectClass}
                      >
                        <option value="">
                          {vendorLoading
                            ? "Loading vendors..."
                            : "Select vendor"}
                        </option>
                        {vendorList.map((vendor) => (
                          <option key={vendor._id} value={vendor._id}>
                            {vendor.companyName}
                          </option>
                        ))}
                        {showSelectedVendor && (
                          <option value={selectedVendorId}>
                            {selectedVendorName}
                          </option>
                        )}
                      </select>
                    </div>
                    <div className="w-full">
                      <InputTitle title="Branch Name" />
                      <CustomInput
                        type="text"
                        name="branchName"
                        placeHolder="Branch Name (e.g. Dubai)"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Branch Email" />
                      <CustomInput
                        type="text"
                        name="branchEmail"
                        placeHolder="user@example.com"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Branch Phone Number" />
                      <CustomInput
                        type="text"
                        name="branchPhoneNumber"
                        placeHolder="+97142345678"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Contact Person Name" />
                      <CustomInput
                        type="text"
                        name="contactPersonName"
                        placeHolder="Contact Person Name"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Contact Person Mobile" />
                      <CustomInput
                        type="text"
                        name="contactPersonMobile"
                        placeHolder="+971501234567"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="State" />
                      <CustomInput
                        type="text"
                        name="state"
                        placeHolder="State"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="City" />
                      <CustomInput
                        type="text"
                        name="city"
                        placeHolder="City"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Street" />
                      <CustomInput
                        type="text"
                        name="street"
                        placeHolder="Street"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Area" />
                      <CustomInput
                        type="text"
                        name="area"
                        placeHolder="Area"
                        defaultValue=""
                      />
                    </div>
                  </div>
                </div>

                {isUpdateMode &&
                  (branchError || (!branchLoading && !branch)) && (
                    <p className="px-6 text-sm text-red-600">
                      Unable to load vendor branch details. Close and reopen
                      the modal to try again.
                    </p>
                  )}

                <div className="items-center p-6 border-t border-gray-200 rounded-b">
                  <Button
                    title={title}
                    styles="bg-indigo-500 hover:bg-indigo-600 w-full text-white"
                    disabled={isPending || (isUpdateMode && !branch)}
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

export default AddVendorBranchModal;
