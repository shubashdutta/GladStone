import { FormProvider, useForm } from "react-hook-form";
import InputTitle from "../../custom/InputTitle";
import UploadImageAsFile from "../../form/custom/CustomSingleImageAsFile";
import { Dispatch, SetStateAction } from "react";
import CustomInputCheck from "../../form/CustomInputCheck";
import CustomSelect from "../../form/custom/CustomSelect";
import {
  useGetAllCompany,
  useGetSpecificCompanyBranch,
} from "../../../hooks/company.hook";
import { checkIfEmpty } from "../../../utils/validation";
import MultipleFile from "../../form/custom/CustomMultipleFiles";
import PassportExpiryDateChange from "../../form/date/PassportExpiryDate";

interface Props {
  required?: boolean;
  selectedImage: File | null;
  setSelectedImage: Dispatch<SetStateAction<File | null>>;
  handleChange: (name: string, value: string | number | boolean) => void;
  employeeFormData: Record<string, any>;
  storeCompany: any;
  selectedFiles?: any;
  setSelectedFiles?: any;
  setEmiratesFiles?: any;
  emiratesFiles?: any;
  entryPermitFiles?: any;
  setEntryPermitFiles?: any;
  onPassportIssueDateChange: (date: {
    year: number;
    month: number;
    day: number;
  }) => void;
  onPassportExpiryDateChange: (date: {
    year: number;
    month: number;
    day: number;
  }) => void;
  onEmiratesIssueDateChange: (date: {
    year: number;
    month: number;
    day: number;
  }) => void;
  onEmiratesExpiryDateChange: (date: {
    year: number;
    month: number;
    day: number;
  }) => void;
  onEntryPermitIssueDateChange: (date: {
    year: number;
    month: number;
    day: number;
  }) => void;
  onEntryPermitExpiryDateChange: (date: {
    year: number;
    month: number;
    day: number;
  }) => void;
  passportIssuedDate: { year: number; month: number; day: number };
  passportExpiredDate: { year: number; month: number; day: number };
  emiratesIssuedDate: { year: number; month: number; day: number };
  emiratesExpiredDate: { year: number; month: number; day: number };
  entryPermitIssueDate: { year: number; month: number; day: number };
  entryPermitExpiryDate: { year: number; month: number; day: number };
}

const TabContent1: React.FC<Props> = ({
  selectedImage,
  setSelectedImage,
  handleChange,
  employeeFormData,
  selectedFiles,
  setSelectedFiles,
  entryPermitFiles,
  setEntryPermitFiles,
  onPassportIssueDateChange,
  onPassportExpiryDateChange,
  onEntryPermitIssueDateChange,
  onEntryPermitExpiryDateChange,
  passportIssuedDate,
  passportExpiredDate,
  entryPermitIssueDate,
  entryPermitExpiryDate,
}) => {
  const methods = useForm();
  const { data: allCompanyData } = useGetAllCompany({ page: 1, limit: 100 });

  const storeCompany: any = [];
  allCompanyData &&
    allCompanyData?.companies?.results?.map((item: any) => {
      const formatTourType = { label: item.companyName, value: item._id };
      storeCompany.push(formatTourType);
    });

  const { data: allBranch } = useGetSpecificCompanyBranch({
    id: employeeFormData.company!,
    page: 1,
    limit: 100,
    search: "",
  });

  const storeBranch: any = [];
  allBranch &&
    allBranch?.companyBranches?.results?.map((item: any) => {
      const formatTourType = { label: item.branchName, value: item._id };
      storeBranch.push(formatTourType);
    });

  const options = [
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
  ];

  return (
    <div>
      <FormProvider {...methods}>
        <div className="w-full flex flex-col gap-5 p-6">
          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-end gap-5">
              <div className="w-full">
                <InputTitle title="Image" />
                <UploadImageAsFile
                  selectedImage={selectedImage}
                  setSelectedImage={setSelectedImage}
                  required
                />
              </div>

              <div className="flex flex-col gap-5 w-full">
                <div className="w-full">
                  <InputTitle title="Company Name" />
                  <CustomSelect
                    name="company"
                    placeHolder="Select Company"
                    defaultValue={employeeFormData.company || ""}
                    options={storeCompany || []}
                    handleChange={(value) => handleChange("company", value)}
                    setSelectValue={() => {}}
                    required
                  />
                </div>
                {!checkIfEmpty(storeBranch) && (
                  <div className="w-full">
                    <InputTitle title="Company Branch" />
                    <CustomSelect
                      name="companyBranch"
                      placeHolder="Select Branch"
                      defaultValue={employeeFormData.companyBranch || ""}
                      options={storeBranch || []}
                      handleChange={(value) =>
                        handleChange("companyBranch", value)
                      }
                      setSelectValue={() => {}}
                      required
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-between gap-5 ">
              <div className="w-full">
                <InputTitle title="Employee Name" />
                <CustomInputCheck
                  type="text"
                  name="name"
                  placeHolder="Employee Name"
                  defaultValue={employeeFormData.name || ""}
                  onChange={(value) => handleChange("name", value)}
                  required
                />
              </div>
              <div className="w-full">
                <InputTitle title="Contact Number" />
                <CustomInputCheck
                  type="text"
                  name="contact"
                  placeHolder="Contact Number"
                  defaultValue={employeeFormData.contact || ""}
                  onChange={(value) => handleChange("contact", value)}
                  required
                />
              </div>
            </div>

            <div className="flex justify-between gap-5 ">
              <div className="w-full">
                <InputTitle title="Nationality" />
                <CustomInputCheck
                  type="text"
                  name="nationality"
                  placeHolder="Nationality"
                  defaultValue={employeeFormData.nationality || ""}
                  onChange={(value) => handleChange("nationality", value)}
                  required
                />
              </div>

              <div className="w-full">
                <InputTitle title="Email Id" />
                <CustomInputCheck
                  type="email"
                  name="email"
                  placeHolder="example@gmail.com"
                  defaultValue={employeeFormData.email || ""}
                  onChange={(value) => handleChange("email", value)}
                  required
                />
              </div>
            </div>

            <div className="flex justify-between gap-5 ">
              <div className="w-1/2">
                <InputTitle title="Gender" />
                <CustomSelect
                  name="gender"
                  placeHolder="Gender"
                  options={options || []}
                  defaultValue={employeeFormData.gender || ""}
                  handleChange={(value) => handleChange("gender", value)}
                  required
                />
              </div>
            </div>

            <div className="flex  justify-between gap-5 ">
              <div className="w-full flex flex-col gap-5 ">
                <div className="w-full">
                  <InputTitle title="Passport Number" />
                  <CustomInputCheck
                    type="text"
                    name="passportId"
                    placeHolder="Passport Number"
                    defaultValue={
                      employeeFormData.passportId ||
                      employeeFormData.passportNumber ||
                      ""
                    }
                    onChange={(value) => handleChange("passportId", value)}
                    required
                  />
                </div>
                <div className="w-full">
                  <InputTitle title="Passport Issue Date" />
                  <div className="w-full">
                    <PassportExpiryDateChange
                      initialYear={passportIssuedDate.year}
                      initialMonth={passportIssuedDate.month}
                      initialDay={passportIssuedDate.day}
                      onPassportExpiryDateChange={onPassportIssueDateChange}
                    />
                  </div>
                </div>

                <div className="w-full">
                  <InputTitle title="Passport Expiry Date" />
                  <div className="w-full">
                    <PassportExpiryDateChange
                      initialYear={passportExpiredDate.year}
                      initialMonth={passportExpiredDate.month}
                      initialDay={passportExpiredDate.day}
                      onPassportExpiryDateChange={onPassportExpiryDateChange}
                    />
                  </div>
                </div>

                <div className="w-full">
                  <InputTitle title="Passport Documents" />
                  <div className="w-full">
                    <MultipleFile
                      selectedFiles={selectedFiles}
                      setSelectedFiles={setSelectedFiles}
                    />
                  </div>
                </div>
              </div>

              <div className="w-full flex flex-col gap-5">
                {/* <div className="w-full">
                  <InputTitle title="Emirates Id" />
                  <CustomInputCheck
                    type="text"
                    name="emiratesId"
                    placeHolder="Emirate Id"
                    defaultValue={employeeFormData.emiratesId || ""}
                    onChange={(value) => handleChange("emiratesId", value)}
                    required
                  />
                </div> */}
                <div className="w-full">
                  <InputTitle title="Entry permit id" />
                  <CustomInputCheck
                    type="text"
                    name="entryPermitId"
                    placeHolder="Entry permit id"
                    defaultValue={employeeFormData.entryPermitId || ""}
                    onChange={(value) => handleChange("entryPermitId", value)}
                    required
                  />
                </div>
                <div className="w-full">
                  <InputTitle title="Entry Permit Issue Date" />
                  <PassportExpiryDateChange
                    initialYear={entryPermitIssueDate.year}
                    initialMonth={entryPermitIssueDate.month}
                    initialDay={entryPermitIssueDate.day}
                    onPassportExpiryDateChange={onEntryPermitIssueDateChange}
                  />
                </div>

                <div className="w-full">
                  <InputTitle title="Entry Permit Expiry Date" />
                  <PassportExpiryDateChange
                    initialYear={entryPermitExpiryDate.year}
                    initialMonth={entryPermitExpiryDate.month}
                    initialDay={entryPermitExpiryDate.day}
                    onPassportExpiryDateChange={onEntryPermitExpiryDateChange}
                  />
                </div>

                <div className="w-full">
                  <InputTitle title="Entry Permit Documents" />
                  <div className="w-full">
                    <MultipleFile
                      selectedFiles={entryPermitFiles}
                      setSelectedFiles={setEntryPermitFiles}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FormProvider>
    </div>
  );
};

export default TabContent1;
