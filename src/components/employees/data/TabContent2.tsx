// import { FormProvider, useForm } from "react-hook-form";
// import InputTitle from "../../custom/InputTitle";
// import CustomInputCheck from "../../form/CustomInputCheck";
// import CustomSelect from "../../form/custom/CustomSelect"; // Adjusted import
// import { useGetAllJobs } from "../../../hooks/jobs.hook";
// import { useGetAllWorkstationWithClient } from "../../../hooks/workstation.hook";
// import { useGetAllShift } from "../../../hooks/shift/shifts.hook";
// import { workTypeOptions } from "../../../constants/option";
// import { FaToggleOff, FaToggleOn } from "react-icons/fa6";
// import { useGetAllClient } from "../../../hooks/client.hook";
// import { useEffect } from "react";
// import JoiningDateChange from "../../form/date/JoiningDate";

// interface Props {
//   required?: boolean;
//   handleChange: (name: string, value: string | number | boolean) => void;
//   employeeFormData: Record<string, any>;
//   isActive: boolean;
//   setIsActive: (value: boolean) => void;
//   onJoiningDateChange: (date: {
//     year: number;
//     month: number;
//     day: number;
//   }) => void;
//   joiningDate: { year: number; month: number; day: number };
// }

// const TabContent2: React.FC<Props> = ({
//   handleChange,
//   employeeFormData,
//   isActive,
//   setIsActive,
//   onJoiningDateChange,
//   joiningDate,
// }) => {
//   const methods = useForm();

//   const { data: allJobsData } = useGetAllJobs({ page: 1, limit: 100 });

//   const { data: allClientData } = useGetAllClient({ page: 1, limit: 100 });
//   const { data: allShiftData } = useGetAllShift({ page: 1, limit: 100 });
//   const { data: allWorkstationDataWithClient, refetch: refetchWorkstation } =
//     useGetAllWorkstationWithClient({
//       filter: employeeFormData.client,
//     });
//   useEffect(() => {
//     refetchWorkstation();
//   }, [employeeFormData.client, refetchWorkstation]);
//   const storeClients: any = [];
//   allClientData &&
//     allClientData?.clients?.results?.map((item: any) => {
//       const formatTourType = { label: item.clientName, value: item._id };
//       storeClients.push(formatTourType);
//     });

//   const storeJobs: any = [];
//   allJobsData &&
//     allJobsData?.jobs?.results?.map((item: any) => {
//       const formatTourType = { label: item.title, value: item._id };
//       storeJobs.push(formatTourType);
//     });

//   const storeWorkstations: any = [];
//   allWorkstationDataWithClient &&
//     allWorkstationDataWithClient?.workstations?.results?.map((item: any) => {
//       const formatTourType = {
//         label: item?.name,
//         value: item?._id,
//       };
//       storeWorkstations.push(formatTourType);
//     });

//   const storeShifts: any = [];
//   allShiftData &&
//     allShiftData?.shifts?.results?.map((item: any) => {
//       const formatTourType = { label: item.name, value: item._id };
//       storeShifts.push(formatTourType);
//     });

//   const handleToggle = (e: any) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsActive(!isActive);
//   };
//   return (
//     <div>
//       <FormProvider {...methods}>
//         <form>
//           <div className="w-full flex flex-col gap-5 p-6">
//             <div className="flex flex-col gap-5">
//               <div className="flex justify-between gap-5 ">
//                 <div className="w-full">
//                   <InputTitle title="Job Title" />
//                   <CustomSelect
//                     name="job"
//                     placeHolder="job title"
//                     options={storeJobs || []}
//                     defaultValue={employeeFormData.job || ""}
//                     handleChange={(value) => handleChange("job", value)}
//                     setSelectValue={() => {}}
//                   />
//                 </div>
//                 <div className="w-full">
//                   <InputTitle title="Joining Date" />
//                   <JoiningDateChange
//                     initialYear={joiningDate.year}
//                     initialMonth={joiningDate.month}
//                     initialDay={joiningDate.day}
//                     onJoiningDateChange={onJoiningDateChange}
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-between gap-5 ">
//                 <div className="w-full">
//                   <InputTitle title="Client" />
//                   <CustomSelect
//                     name="Client"
//                     placeHolder="Client"
//                     options={storeClients || []}
//                     defaultValue={employeeFormData.client || ""}
//                     handleChange={(value) => handleChange("client", value)}
//                     setSelectValue={() => {}}
//                   />
//                 </div>
//                 <div className="w-full">
//                   <InputTitle title="WorkStation" />
//                   <CustomSelect
//                     name="workStation"
//                     placeHolder="workStation"
//                     options={storeWorkstations || []}
//                     defaultValue={employeeFormData.workStation || ""}
//                     handleChange={(value) => handleChange("workStation", value)}
//                     setSelectValue={() => {}}
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-between gap-5 ">
//                 <div className="w-full">
//                   <InputTitle title="Working Days" />
//                   <CustomInputCheck
//                     type="number"
//                     name="workingDays"
//                     placeHolder="Working Days"
//                     defaultValue={employeeFormData.workingDays || ""}
//                     onChange={(value) => handleChange("workingDays", value)}
//                     required
//                   />
//                 </div>
//                 <div className="w-full">
//                   <InputTitle title="Working Hours" />
//                   <CustomInputCheck
//                     type="number"
//                     name="workingHours"
//                     placeHolder="Working Hours"
//                     defaultValue={employeeFormData.workingHours || ""}
//                     onChange={(value) => handleChange("workingHours", value)}
//                     required
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-between gap-5 ">
//                 <div className="w-full">
//                   <InputTitle title="Shifts" />
//                   <CustomSelect
//                     name="shift"
//                     placeHolder="shift"
//                     options={storeShifts || []}
//                     defaultValue={employeeFormData.shift || ""}
//                     handleChange={(value) => handleChange("shift", value)}
//                     setSelectValue={() => {}}
//                   />
//                 </div>
//                 <div className="w-full">
//                   <InputTitle title="WorkType" />
//                   <CustomSelect
//                     name="workType"
//                     placeHolder="workType"
//                     options={workTypeOptions || []}
//                     defaultValue={employeeFormData.workType || ""}
//                     handleChange={(value) => handleChange("workType", value)}
//                     setSelectValue={() => {}}
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-between gap-5 ">
//                 <div className="w-full">
//                   <InputTitle title="MOL Number" />
//                   <CustomInputCheck
//                     type="text"
//                     name="molPersonId"
//                     placeHolder="MOL Number"
//                     defaultValue={employeeFormData.molPersonId || ""}
//                     onChange={(value) => handleChange("molPersonId", value)}
//                   />
//                 </div>
//                 <div className="w-full">
//                   <InputTitle title="Account Number" />
//                   <CustomInputCheck
//                     type="text"
//                     name="accountNumber"
//                     placeHolder="Account Number"
//                     defaultValue={employeeFormData.accountNumber || ""}
//                     onChange={(value) => handleChange("accountNumber", value)}
//                   />
//                 </div>
//               </div>

//               <div>
//                 <InputTitle title="is Active" />

//                 {isActive ? (
//                   <FaToggleOn
//                     className="h-7 w-7 text-green-500"
//                     onClick={(e) => handleToggle(e)}
//                   />
//                 ) : (
//                   <FaToggleOff
//                     className="h-7 w-7 text-red-500"
//                     onClick={(e) => handleToggle(e)}
//                   />
//                 )}
//               </div>
//             </div>
//           </div>
//         </form>
//       </FormProvider>
//     </div>
//   );
// };

// export default TabContent2;

import { FormProvider, useForm } from "react-hook-form";
import InputTitle from "../../custom/InputTitle";
import CustomInputCheck from "../../form/CustomInputCheck";
import CustomSelect from "../../form/custom/CustomSelect";
import { useGetAllJobs } from "../../../hooks/jobs.hook";
import { useGetAllWorkstationWithClient } from "../../../hooks/workstation.hook";
import { useGetAllShift } from "../../../hooks/shift/shifts.hook";
import { workTypeOptions } from "../../../constants/option";
import { FaToggleOff, FaToggleOn } from "react-icons/fa6";
import { useGetAllClient } from "../../../hooks/client.hook";
import { useEffect } from "react";
import JoiningDateChange from "../../form/date/JoiningDate";

interface Props {
  required?: boolean;
  handleChange: (name: string, value: string | number | boolean) => void;
  employeeFormData: Record<string, any>;
  isActive: boolean;
  setIsActive: (value: boolean) => void;
  onJoiningDateChange: (date: {
    year: number;
    month: number;
    day: number;
  }) => void;
  joiningDate: { year: number; month: number; day: number };
}

const TabContent2: React.FC<Props> = ({
  handleChange,
  employeeFormData,
  isActive,
  setIsActive,
  onJoiningDateChange,
  joiningDate,
}) => {
  const methods = useForm();

  const { data: allJobsData } = useGetAllJobs({ page: 1, limit: 100 });
  const { data: allClientData } = useGetAllClient({ page: 1, limit: 100 });
  const { data: allShiftData } = useGetAllShift({ page: 1, limit: 100 });
  const { data: allWorkstationDataWithClient, refetch: refetchWorkstation } =
    useGetAllWorkstationWithClient({
      filter: employeeFormData.client,
    });

  useEffect(() => {
    refetchWorkstation();
  }, [employeeFormData.client, refetchWorkstation]);

  const storeClients =
    allClientData?.clients?.results?.map((item: any) => ({
      label: item.clientName,
      value: item._id,
    })) || [];

  const storeJobs =
    allJobsData?.jobs?.results?.map((item: any) => ({
      label: item.title,
      value: item._id,
    })) || [];

  const storeWorkstations =
    allWorkstationDataWithClient?.workstations?.results?.map((item: any) => ({
      label: item?.name,
      value: item?._id,
    })) || [];

  const storeShifts =
    allShiftData?.shifts?.results?.map((item: any) => ({
      label: item.name,
      value: item._id,
    })) || [];

  const handleToggle = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setIsActive(!isActive);
  };

  return (
    <div className="w-full">
      <FormProvider {...methods}>
        <div className="w-full flex flex-col gap-6 p-6">
          {/* Role, Schedule & Assignment */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">
              Job, Client & Work Schedule
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="w-full">
                <InputTitle title="Job Title" />
                <CustomSelect
                  name="job"
                  placeHolder="Select Job Title"
                  options={storeJobs}
                  defaultValue={employeeFormData.job || ""}
                  handleChange={(value) => handleChange("job", value)}
                  setSelectValue={() => {}}
                />
              </div>

              <div className="w-full">
                <InputTitle title="Joining Date" />
                <JoiningDateChange
                  initialYear={joiningDate.year}
                  initialMonth={joiningDate.month}
                  initialDay={joiningDate.day}
                  onJoiningDateChange={onJoiningDateChange}
                />
              </div>

              <div className="w-full">
                <InputTitle title="Client" />
                <CustomSelect
                  name="client"
                  placeHolder="Select Client"
                  options={storeClients}
                  defaultValue={employeeFormData.client || ""}
                  handleChange={(value) => handleChange("client", value)}
                  setSelectValue={() => {}}
                />
              </div>

              <div className="w-full">
                <InputTitle title="WorkStation" />
                <CustomSelect
                  name="workStation"
                  placeHolder="Select WorkStation"
                  options={storeWorkstations}
                  defaultValue={employeeFormData.workStation || ""}
                  handleChange={(value) => handleChange("workStation", value)}
                  setSelectValue={() => {}}
                />
              </div>

              <div className="w-full">
                <InputTitle title="Vendor ID (Optional)" />
                <CustomInputCheck
                  type="text"
                  name="vendor"
                  placeHolder="Vendor ID (if supplied to vendor)"
                  defaultValue={employeeFormData.vendor || ""}
                  onChange={(value) => handleChange("vendor", value)}
                />
              </div>

              <div className="w-full">
                <InputTitle title="Vendor Branch ID (Optional)" />
                <CustomInputCheck
                  type="text"
                  name="vendorBranch"
                  placeHolder="Vendor Branch ID"
                  defaultValue={employeeFormData.vendorBranch || ""}
                  onChange={(value) => handleChange("vendorBranch", value)}
                />
              </div>

              <div className="w-full">
                <InputTitle title="Working Days" />
                <CustomInputCheck
                  type="number"
                  name="workingDays"
                  placeHolder="Working Days"
                  defaultValue={employeeFormData.workingDays || ""}
                  onChange={(value) => handleChange("workingDays", value)}
                  required
                />
              </div>

              <div className="w-full">
                <InputTitle title="Working Hours" />
                <CustomInputCheck
                  type="number"
                  name="workingHours"
                  placeHolder="Working Hours"
                  defaultValue={employeeFormData.workingHours || ""}
                  onChange={(value) => handleChange("workingHours", value)}
                  required
                />
              </div>

              <div className="w-full">
                <InputTitle title="Shifts" />
                <CustomSelect
                  name="shift"
                  placeHolder="Select Shift"
                  options={storeShifts}
                  defaultValue={employeeFormData.shift || ""}
                  handleChange={(value) => handleChange("shift", value)}
                  setSelectValue={() => {}}
                />
              </div>

              <div className="w-full">
                <InputTitle title="WorkType" />
                <CustomSelect
                  name="workType"
                  placeHolder="Select WorkType"
                  options={workTypeOptions}
                  defaultValue={employeeFormData.workType || ""}
                  handleChange={(value) => handleChange("workType", value)}
                  setSelectValue={() => {}}
                />
              </div>
            </div>
          </div>

          {/* MOL & WPS Bank Details */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">
              MOL & WPS Bank Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="w-full">
                <InputTitle title="MOL Number" />
                <CustomInputCheck
                  type="text"
                  name="molPersonId"
                  placeHolder="MOL Labour Person ID"
                  defaultValue={employeeFormData.molPersonId || ""}
                  onChange={(value) => handleChange("molPersonId", value)}
                />
              </div>

              <div className="w-full">
                <InputTitle title="Account Number" />
                <CustomInputCheck
                  type="text"
                  name="accountNumber"
                  placeHolder="Account / WPS Card Number (8-20 digits)"
                  defaultValue={employeeFormData.accountNumber || ""}
                  onChange={(value) => handleChange("accountNumber", value)}
                />
              </div>

              <div className="w-full">
                <InputTitle title="Bank Name" />
                <CustomInputCheck
                  type="text"
                  name="bankName"
                  placeHolder="Bank Name"
                  defaultValue={employeeFormData.bankName || ""}
                  onChange={(value) => handleChange("bankName", value)}
                />
              </div>

              <div className="w-full">
                <InputTitle title="IBAN" />
                <CustomInputCheck
                  type="text"
                  name="iban"
                  placeHolder="IBAN"
                  defaultValue={employeeFormData.iban || ""}
                  onChange={(value) => handleChange("iban", value)}
                />
              </div>

              <div className="w-full md:col-span-2">
                <InputTitle title="Bank Routing Code" />
                <CustomInputCheck
                  type="text"
                  name="bankRoutingCode"
                  placeHolder="Bank Routing Code"
                  defaultValue={employeeFormData.bankRoutingCode || ""}
                  onChange={(value) => handleChange("bankRoutingCode", value)}
                />
              </div>
            </div>
          </div>

          {/* Active Status */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs flex items-center justify-between">
            <div>
              <InputTitle title="Is Active" />
              <p className="text-xs text-gray-500">
                Toggle whether this employee profile is currently active
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggle}
              aria-label="Toggle Active Status"
              className="cursor-pointer"
            >
              {isActive ? (
                <FaToggleOn className="h-8 w-8 text-green-500" />
              ) : (
                <FaToggleOff className="h-8 w-8 text-red-500" />
              )}
            </button>
          </div>
        </div>
      </FormProvider>
    </div>
  );
};

export default TabContent2;
