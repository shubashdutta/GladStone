import { FormProvider, useForm } from "react-hook-form";
import InputTitle from "../../custom/InputTitle";
import { Dispatch, SetStateAction } from "react";
import CustomInputCheck from "../../form/CustomInputCheck";
import {
  useGetAllCompany,
  useGetSpecificCompanyBranch,
} from "../../../hooks/company.hook";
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
  passportIssuedDate: { year: number; month: number; day: number };
  passportExpiredDate: { year: number; month: number; day: number };
  emiratesIssuedDate: { year: number; month: number; day: number };
  emiratesExpiredDate: { year: number; month: number; day: number };
}

const TabContent4: React.FC<Props> = ({
  handleChange,
  employeeFormData,

  emiratesFiles,
  setEmiratesFiles,

  onEmiratesIssueDateChange,
  onEmiratesExpiryDateChange,

  emiratesIssuedDate,
  emiratesExpiredDate,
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

  return (
    <div>
      <FormProvider {...methods}>
        <div className="w-full flex flex-col gap-5 p-6">
          <div className="w-full flex flex-col gap-5">
            <div className="w-full">
              <InputTitle title="Emirates Id" />
              <CustomInputCheck
                type="text"
                name="emiratesId"
                placeHolder="Emirate Id"
                defaultValue={employeeFormData.emiratesId || ""}
                onChange={(value) => handleChange("emiratesId", value)}
                required
              />
            </div>

            <div className="w-full">
              <InputTitle title="Emirates Issue Date" />
              <PassportExpiryDateChange
                initialYear={emiratesIssuedDate.year}
                initialMonth={emiratesIssuedDate.month}
                initialDay={emiratesIssuedDate.day}
                onPassportExpiryDateChange={onEmiratesIssueDateChange}
              />
            </div>

            <div className="w-full">
              <InputTitle title="Emirates Expiry Date" />
              <PassportExpiryDateChange
                initialYear={emiratesExpiredDate.year}
                initialMonth={emiratesExpiredDate.month}
                initialDay={emiratesExpiredDate.day}
                onPassportExpiryDateChange={onEmiratesExpiryDateChange}
              />
            </div>

            <div className="w-full">
              <InputTitle title="Emirates Documents" />
              <div className="w-full">
                <MultipleFile
                  selectedFiles={emiratesFiles}
                  setSelectedFiles={setEmiratesFiles}
                />
              </div>
            </div>
          </div>
        </div>
      </FormProvider>
    </div>
  );
};

export default TabContent4;
