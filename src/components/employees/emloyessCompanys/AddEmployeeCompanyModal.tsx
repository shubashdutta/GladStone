import React, { useEffect, useRef, useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useClickOutside } from "../../../hooks/useClickOutside";
import Transition from "../../../lib/Transition";
import InputTitle from "../../../components/custom/InputTitle";
import CustomInput from "../../../components/custom/CustomInput";
import Button from "../../../components/custom/Custombutton";
import { useCreateEmployeeCompany } from "@/hooks/payroll/empolyeeCompany.hook";

export interface AddEmployeeCompanyFormValues {
  companyName: string;
  taxNumber: string;
  companyEmail: string;
  companyPhoneNumber: string;
  contactPersonName: string;
  contactPersonMobile: string;
  state: string;
  city: string;
  street: string;
  area: string;
  type: string;
  molEstablishmentId: string;
  htaAccountNumber: string;
  bankName: string;
  bankRoutingCode: string;
}

interface AddEmployeeCompanyModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title?: string;
}

const defaultFormValues: AddEmployeeCompanyFormValues = {
  companyName: "",
  taxNumber: "",
  companyEmail: "",
  companyPhoneNumber: "",
  contactPersonName: "",
  contactPersonMobile: "",
  state: "",
  city: "",
  street: "",
  area: "",
  type: "",
  molEstablishmentId: "",
  htaAccountNumber: "",
  bankName: "",
  bankRoutingCode: "",
};

const AddEmployeeCompanyModal: React.FC<AddEmployeeCompanyModalProps> = ({
  visible,
  isPending = false,
  onClose,
  setVisible,
  title = "Add Employee Company",
}) => {
  const modalContent = useRef<HTMLDivElement>(null);
  const methods = useForm<AddEmployeeCompanyFormValues>({
    defaultValues: defaultFormValues,
  });

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: createEmployeeCompany, isPending: isCreating } =
    useCreateEmployeeCompany();
  const isSubmitting = isPending || isCreating;

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [legalDocs, setLegalDocs] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string>("");

  useEffect(() => {
    if (!visible) {
      setFileError("");
    }
  }, [visible]);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setLogoFile(file);
  };

  const handleLegalDocsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files ?? []);
    if (selectedFiles.length > 5) {
      setFileError("You can upload up to 5 legal documents.");
      setLegalDocs(selectedFiles.slice(0, 5));
      return;
    }
    setFileError("");
    setLegalDocs(selectedFiles);
  };

  const buildFormData = (values: AddEmployeeCompanyFormValues): FormData => {
    const fd = new FormData();
    fd.append("companyName", values.companyName.trim());
    fd.append("taxNumber", values.taxNumber.trim());
    fd.append("companyEmail", values.companyEmail.trim());
    fd.append("companyPhoneNumber", values.companyPhoneNumber.trim());
    fd.append("contactPersonName", values.contactPersonName.trim());
    fd.append("contactPersonMobile", values.contactPersonMobile.trim());
    fd.append("state", values.state.trim());
    fd.append("city", values.city.trim());
    fd.append("street", values.street.trim());
    fd.append("area", values.area.trim());
    fd.append("molEstablishmentId", values.molEstablishmentId.trim());
    fd.append("htaAccountNumber", values.htaAccountNumber.trim());

    if (values.type?.trim()) {
      fd.append("type", values.type.trim());
    }
    if (values.bankName?.trim()) {
      fd.append("bankName", values.bankName.trim());
    }
    if (values.bankRoutingCode?.trim()) {
      fd.append("bankRoutingCode", values.bankRoutingCode.trim());
    }
    if (logoFile) {
      fd.append("logo", logoFile);
    }
    legalDocs.slice(0, 5).forEach((doc) => {
      fd.append("legalDocs", doc);
    });

    return fd;
  };

  const handleFormSubmit: SubmitHandler<AddEmployeeCompanyFormValues> = async (
    data,
  ) => {
    try {
      setFileError("");
      const formData = buildFormData(data);
      await createEmployeeCompany(formData);

      methods.reset(defaultFormValues);
      setLogoFile(null);
      setLegalDocs([]);
      setVisible(false);
    } catch (error) {
      setFileError(
        error instanceof Error
          ? error.message
          : "Failed to save employee company.",
      );
    }
  };

  return (
    <>
      <Transition
        className="fixed inset-0 bg-slate-900 bg-opacity-30 z-50 transition-opacity"
        show={visible}
        enter="transition ease-out duration-200"
        enterStart="opacity-0"
        enterEnd="opacity-100"
        leave="transition ease-out duration-100"
        leaveStart="opacity-100"
        leaveEnd="opacity-0"
        aria-hidden="true"
      />

      <Transition
        id="employee-company-modal"
        className="fixed inset-0 z-[100] overflow-hidden flex items-start top-12 mb-4 justify-center px-4 sm:px-6"
        role="dialog"
        aria-modal="true"
        show={visible}
        enter="transition ease-in-out duration-200"
        enterStart="opacity-0 translate-y-4"
        enterEnd="opacity-100 translate-y-0"
        leave="transition ease-in-out duration-200"
        leaveStart="opacity-100 translate-y-0"
        leaveEnd="opacity-0 translate-y-4"
      >
        <div
          ref={modalContent}
          className="bg-white border border-transparent overflow-auto max-w-2xl w-full max-h-[90vh] rounded shadow-lg"
        >
          <div className="relative bg-white rounded-lg shadow">
            <div className="flex items-start justify-between p-5 border-b rounded-t">
              <h3 className="text-xl font-semibold">{title}</h3>
              <button
                type="button"
                aria-label="Close"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center"
                onClick={onClose}
              >
                <IoCloseSharp className="text-3xl" />
              </button>
            </div>

            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(handleFormSubmit)}>
                <div className="w-full flex flex-col gap-5 p-6">
                  {fileError && (
                    <div className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">
                      {fileError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="w-full">
                      <InputTitle title="Company Name *" />
                      <CustomInput
                        type="text"
                        name="companyName"
                        placeHolder="Enter company name"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Tax Number *" />
                      <CustomInput
                        type="text"
                        name="taxNumber"
                        placeHolder="Enter tax number"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Company Email *" />
                      <CustomInput
                        type="email"
                        name="companyEmail"
                        placeHolder="company@example.com"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Company Phone Number *" />
                      <CustomInput
                        type="text"
                        name="companyPhoneNumber"
                        placeHolder="Enter phone number"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Contact Person Name *" />
                      <CustomInput
                        type="text"
                        name="contactPersonName"
                        placeHolder="Enter contact person name"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Contact Person Mobile *" />
                      <CustomInput
                        type="text"
                        name="contactPersonMobile"
                        placeHolder="Enter contact mobile"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="State *" />
                      <CustomInput
                        type="text"
                        name="state"
                        placeHolder="Enter state"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="City *" />
                      <CustomInput
                        type="text"
                        name="city"
                        placeHolder="Enter city"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Street *" />
                      <CustomInput
                        type="text"
                        name="street"
                        placeHolder="Enter street"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Area *" />
                      <CustomInput
                        type="text"
                        name="area"
                        placeHolder="Enter area"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Type" />
                      <select
                        className="w-full outline-none py-2 pl-4 rounded-md bg-white border border-[#CACACA] text-sm text-slate-500"
                        {...methods.register("type")}
                      >
                        <option value="">Select type (optional)</option>
                        <option value="vendor">Vendor</option>
                        <option value="self">Self</option>
                      </select>
                    </div>

                    <div className="w-full">
                      <InputTitle title="MOL Establishment ID *" />
                      <CustomInput
                        type="text"
                        name="molEstablishmentId"
                        placeHolder="Enter MOL / MOHRE ID"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="HTA Account Number *" />
                      <CustomInput
                        type="text"
                        name="htaAccountNumber"
                        placeHolder="Enter HTA account number"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Bank Name" />
                      <CustomInput
                        type="text"
                        name="bankName"
                        placeHolder="Optional bank name"
                      />
                    </div>

                    <div className="w-full sm:col-span-2">
                      <InputTitle title="Bank Routing Code" />
                      <CustomInput
                        type="text"
                        name="bankRoutingCode"
                        placeHolder="Optional bank routing code"
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Logo (One image)" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoChange}
                        className="block w-full text-xs text-gray-600 file:mr-3 file:rounded file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-gray-700 hover:file:bg-gray-200"
                      />
                      {logoFile && (
                        <p className="mt-1 text-xs text-gray-500">
                          Selected: {logoFile.name}
                        </p>
                      )}
                    </div>

                    <div className="w-full">
                      <InputTitle title="Legal Docs (Up to 5 files)" />
                      <input
                        type="file"
                        multiple
                        onChange={handleLegalDocsChange}
                        className="block w-full text-xs text-gray-600 file:mr-3 file:rounded file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-gray-700 hover:file:bg-gray-200"
                      />
                      {legalDocs.length > 0 && (
                        <p className="mt-1 text-xs text-gray-500">
                          {legalDocs.length} file(s) selected
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="items-center p-6 border-t border-gray-200 rounded-b">
                  <Button
                    title={isSubmitting ? "Saving..." : title}
                    styles="bg-indigo-500 hover:bg-indigo-600 w-full text-white"
                    disabled={isSubmitting}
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

export default AddEmployeeCompanyModal;
