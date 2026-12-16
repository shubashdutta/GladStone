// import { FormProvider, useForm } from "react-hook-form";
// import InputTitle from "../../custom/InputTitle";
// import CustomInputCheck from "../../form/CustomInputCheck";
// import MultipleFile from "../../form/custom/CustomMultipleFiles";
// import PassportExpiryDateChange from "../../form/date/PassportExpiryDate";

// interface Props {
//   required?: boolean;
//   handleChange: (name: string, value: string | number | boolean) => void;
//   employeeFormData: Record<string, any>;
//   setEmiratesFiles?: any;
//   emiratesFiles?: any;
//   cvFiles?: any;
//   setCvFiles?: any;
//   contractFiles?: any;
//   setContractFiles?: any;
//   jobDetaiisDocFiles?: any;
//   setJobDetaiisDocFiles?: any;
//   onEmiratesIssueDateChange: (date: {
//     year: number;
//     month: number;
//     day: number;
//   }) => void;
//   onEmiratesExpiryDateChange: (date: {
//     year: number;
//     month: number;
//     day: number;
//   }) => void;

//   emiratesIssuedDate: { year: number; month: number; day: number };
//   emiratesExpiredDate: { year: number; month: number; day: number };
// }

// const TabContent4: React.FC<Props> = ({
//   handleChange,
//   employeeFormData,
//   emiratesFiles,
//   setEmiratesFiles,
//   onEmiratesIssueDateChange,
//   onEmiratesExpiryDateChange,
//   emiratesIssuedDate,
//   emiratesExpiredDate,
//   cvFiles,
//   setCvFiles,
//   contractFiles,
//   setContractFiles,
//   jobDetaiisDocFiles,
//   setJobDetaiisDocFiles,
// }) => {
//   const methods = useForm();

//   return (
//     <div>
//       <FormProvider {...methods}>
//         <div className="w-full flex flex-col md:flex-row gap-5 p-6">
//           <div className="flex flex-col w-full md:w-1/2 gap-5">
//             <div className="w-full">
//               <InputTitle title="Emirates Id" />
//               <CustomInputCheck
//                 type="text"
//                 name="emiratesId"
//                 placeHolder="Emirate Id"
//                 defaultValue={employeeFormData.emiratesId || ""}
//                 onChange={(value) => handleChange("emiratesId", value)}
//                 required
//               />
//             </div>

//             <div className="w-full">
//               <InputTitle title="Emirates Issue Date" />
//               <PassportExpiryDateChange
//                 initialYear={emiratesIssuedDate.year}
//                 initialMonth={emiratesIssuedDate.month}
//                 initialDay={emiratesIssuedDate.day}
//                 onPassportExpiryDateChange={onEmiratesIssueDateChange}
//               />
//             </div>

//             <div className="w-full">
//               <InputTitle title="Emirates Expiry Date" />
//               <PassportExpiryDateChange
//                 initialYear={emiratesExpiredDate.year}
//                 initialMonth={emiratesExpiredDate.month}
//                 initialDay={emiratesExpiredDate.day}
//                 onPassportExpiryDateChange={onEmiratesExpiryDateChange}
//               />
//             </div>

//             <div className="w-full">
//               <InputTitle title="Emirates Documents" />
//               <div className="w-full">
//                 <MultipleFile
//                   selectedFiles={emiratesFiles}
//                   setSelectedFiles={setEmiratesFiles}
//                 />
//               </div>
//             </div>
//           </div>
//           <div className="w-full md:w-1/2 flex flex-col gap-5">
//             <div className="w-full">
//               <InputTitle title="Upload CV" />
//               <div className="w-full">
//                 <MultipleFile
//                   selectedFiles={cvFiles}
//                   setSelectedFiles={setCvFiles}
//                 />
//               </div>
//             </div>
//             <div className="w-full">
//               <InputTitle title="Upload Contract" />
//               <div className="w-full">
//                 <MultipleFile
//                   selectedFiles={contractFiles}
//                   setSelectedFiles={setContractFiles}
//                 />
//               </div>
//             </div>
//             <div className="w-full">
//               <InputTitle title="Upload Job Details File" />
//               <div className="w-full">
//                 <MultipleFile
//                   selectedFiles={jobDetaiisDocFiles}
//                   setSelectedFiles={setJobDetaiisDocFiles}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </FormProvider>
//     </div>
//   );
// };

// export default TabContent4;

import { FormProvider, useForm } from "react-hook-form";
import InputTitle from "../../custom/InputTitle";
import CustomInputCheck from "../../form/CustomInputCheck";
import MultipleFile from "../../form/custom/CustomMultipleFiles";
import PassportExpiryDateChange from "../../form/date/PassportExpiryDate";

interface DateValue {
  year: number;
  month: number;
  day: number;
}

interface Props {
  required?: boolean;
  handleChange: (name: string, value: string | number | boolean) => void;
  employeeFormData: Record<string, any>;
  setEmiratesFiles?: any;
  emiratesFiles?: any;
  cvFiles?: any;
  setCvFiles?: any;
  contractFiles?: any;
  setContractFiles?: any;
  jobDetaiisDocFiles?: any;
  setJobDetaiisDocFiles?: any;
  onEmiratesIssueDateChange: (date: DateValue) => void;
  onEmiratesExpiryDateChange: (date: DateValue) => void;
  emiratesIssuedDate: DateValue;
  emiratesExpiredDate: DateValue;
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
  cvFiles,
  setCvFiles,
  contractFiles,
  setContractFiles,
  jobDetaiisDocFiles,
  setJobDetaiisDocFiles,
}) => {
  const methods = useForm();

  return (
    <div className="w-full">
      <FormProvider {...methods}>
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
          {/* Emirates ID Card */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs flex flex-col gap-5">
            <h3 className="text-sm font-semibold text-gray-800">
              Emirates ID & Documents
            </h3>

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
              <MultipleFile
                selectedFiles={emiratesFiles}
                setSelectedFiles={setEmiratesFiles}
              />
            </div>
          </div>

          {/* Supporting Documents Card */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs flex flex-col gap-5">
            <h3 className="text-sm font-semibold text-gray-800">
              Employment & Legal Documents
            </h3>

            <div className="w-full">
              <InputTitle title="Upload CV" />
              <MultipleFile
                selectedFiles={cvFiles}
                setSelectedFiles={setCvFiles}
              />
            </div>

            <div className="w-full">
              <InputTitle title="Upload Contract" />
              <MultipleFile
                selectedFiles={contractFiles}
                setSelectedFiles={setContractFiles}
              />
            </div>

            <div className="w-full">
              <InputTitle title="Upload Job Details File" />
              <MultipleFile
                selectedFiles={jobDetaiisDocFiles}
                setSelectedFiles={setJobDetaiisDocFiles}
              />
            </div>
          </div>
        </div>
      </FormProvider>
    </div>
  );
};

export default TabContent4;
