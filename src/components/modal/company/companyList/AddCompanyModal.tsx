import { IoCloseSharp } from "react-icons/io5";
import { useRef, useState } from "react";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { useClickOutside } from "../../../../hooks/useClickOutside";
import { getValue } from "../../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../../utils/toast";
import Transition from "../../../../lib/Transition";
import InputTitle from "../../../custom/InputTitle";
import CustomInput from "../../../form/custom/CustomInput";
import UploadImageAsFile from "../../../form/custom/CustomSingleImageAsFile";
import Button from "../../../custom/Custombutton";
import { useAddCompany } from "../../../../hooks/company.hook";
import CustomSelect from "../../../form/custom/CustomSelect";

export interface Props {
  role: string;
  permission: string;
}

interface AddCompanyModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
}

const AddCompanyModal: React.FC<AddCompanyModalProps> = ({
  visible,
  onClose,
  setVisible,
  title,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);
  const legalDocsInput = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [legalDocs, setLegalDocs] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  useClickOutside(modalContent, visible, setVisible);
  const { mutateAsync: addCompany, isPending } = useAddCompany();
  const methods = useForm();
  const CompanyTypes = [
    {
      value: "self",
      label: "self",
    },
    {
      value: "vendor",
      label: "vendor",
    },
  ];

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

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    console.log({ datas: data });
    try {
      const formData = new FormData();
      formData.append("companyName", data.companyName);
      formData.append("companyEmail", data.companyEmail);
      formData.append("taxNumber", data.taxNumber);
      formData.append("companyPhoneNumber", data.companyPhoneNumber);
      formData.append("contactPersonName", data.contactPersonName);
      formData.append("contactPersonMobile", data.contactPersonMobile);
      formData.append("state", data.state);
      formData.append("city", data.city);
      formData.append("street", data.street);
      formData.append("area", data.area);
      if (data.companyType) {
        formData.append("type", data.companyType);
      }
      [
        "molEstablishmentId",
        "htaAccountNumber",
        "bankName",
        "bankRoutingCode",
      ].forEach((field) => {
        const value = data[field]?.trim();
        if (value) {
          formData.append(field, value);
        }
      });
      if (selectedImage) {
        formData.append("logo", selectedImage);
      }
      legalDocs.slice(0, 5).forEach((doc) => {
        formData.append("legalDocs", doc);
      });
      const response = await addCompany(formData);
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
      methods.reset();
      setLegalDocs([]);
      setFileError("");
      if (legalDocsInput.current) {
        legalDocsInput.current.value = "";
      }
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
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
        id={"category"}
        className="fixed inset-0 z-[100] overflow-hidden flex items-start top-20 mb-4 justify-center px-4 sm:px-6"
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
          className="bg-white border border-transparent overflow-auto max-w-xl w-full max-h-full rounded shadow-lg"
        >
          <div className="relative bg-white rounded-lg shadow">
            <div className="flex items-start justify-between p-5 border-b rounded-t">
              <h3 className="text-xl font-semibold">{title}</h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center"
                data-modal-toggle="add-user-modal"
                onClick={onClose}
              >
                <IoCloseSharp className="text-3xl" />
              </button>
            </div>
            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(onSubmit)}>
                <div className="w-full flex flex-col gap-5 p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="w-full">
                      <InputTitle title="Company Name" />
                      <CustomInput
                        type="text"
                        name="companyName"
                        placeHolder="Company Name"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Company Type" />

                      <CustomSelect
                        name="companyType"
                        placeHolder="Company Type"
                        options={CompanyTypes}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Company Email" />
                      <CustomInput
                        type="text"
                        name="companyEmail"
                        placeHolder="Company Email"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="TaxNumber" />
                      <CustomInput
                        type="text"
                        name="taxNumber"
                        placeHolder="TaxNumber"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Company PhoneNumber" />
                      <CustomInput
                        type="text"
                        name="companyPhoneNumber"
                        placeHolder="Company PhoneNumber"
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
                      <InputTitle title="Contact Person Number" />
                      <CustomInput
                        type="text"
                        name="contactPersonMobile"
                        placeHolder="Contact Person Number"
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
                    <div className="w-full">
                      <InputTitle title="MOL Establishment ID" />
                      <CustomInput
                        type="text"
                        name="molEstablishmentId"
                        placeHolder="MOL / MOHRE ID"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="HTA Account Number" />
                      <CustomInput
                        type="text"
                        name="htaAccountNumber"
                        placeHolder="HTA Account Number"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Bank Name" />
                      <CustomInput
                        type="text"
                        name="bankName"
                        placeHolder="Bank Name"
                        defaultValue=""
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Bank Routing Code" />
                      <CustomInput
                        type="text"
                        name="bankRoutingCode"
                        placeHolder="Bank Routing Code"
                        defaultValue=""
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Logo" />
                      <UploadImageAsFile
                        selectedImage={selectedImage}
                        setSelectedImage={setSelectedImage}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Legal Docs (Up to 5 files)" />
                      <input
                        ref={legalDocsInput}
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
                      {fileError && (
                        <p className="mt-1 text-xs text-red-600">{fileError}</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="items-center p-6 border-t border-gray-200 rounded-b">
                  <Button
                    title={isPending ? "Saving..." : title}
                    styles="bg-indigo-500 hover:bg-indigo-600 w-full text-white disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                    disabled={isPending}
                    component={
                      isPending ? (
                        <span
                          role="status"
                          className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                        />
                      ) : undefined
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

export default AddCompanyModal;
