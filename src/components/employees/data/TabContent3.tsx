// import { FormProvider, useForm } from "react-hook-form";
// import InputTitle from "../../custom/InputTitle";
// import CustomInputCheck from "../../form/CustomInputCheck";
// import AddAccessories from "../../form/multiple/AddAccessories";
// import AddAllowance from "../../form/multiple/AddAllowance";

// interface Props {
//   required?: boolean;
//   handleChange: (name: string, value: string | number | boolean) => void;
//   employeeFormData: Record<string, any>;
//   highlights: { data: string }[];
//   setHighlights: (val: { data: string }[]) => void;
//   allowances: { title: string; amount: string }[];
//   setAllowances: (val: { title: string; amount: string }[]) => void;
// }

// const TabContent3: React.FC<Props> = ({
//   handleChange,
//   employeeFormData,
//   highlights,
//   setHighlights,
//   allowances,
//   setAllowances,
// }) => {
//   const methods = useForm();

//   return (
//     <div>
//       <FormProvider {...methods}>
//         <form>
//           <div className="w-full flex flex-col gap-5 p-6">
//             <div className="flex flex-col gap-5">
//               {/* Other form fields */}
//               <div className="flex justify-between gap-5 ">
//                 <div className="w-full md:w-1/2">
//                   <InputTitle title="Basic Salary" />
//                   <CustomInputCheck
//                     type="number"
//                     name="basicSalary"
//                     placeHolder="Basic Salary"
//                     defaultValue={employeeFormData.basicSalary || ""}
//                     onChange={(value) => handleChange("basicSalary", value)}
//                   />
//                 </div>
//               </div>

//               {/* AddAccessories Component */}
//               <div className="flex flex-col gap-4">
//                 <div className="w-full">
//                   <InputTitle title="Equipments and Accessories" />
//                   <AddAccessories
//                     placeHolder="Enter equipment"
//                     type="text"
//                     required={false}
//                     setHighlights={setHighlights}
//                     highlights={highlights}
//                   />
//                 </div>
//                 <div className="w-full">
//                   <div className="w-full">
//                     <InputTitle title="Allowances" />
//                     <AddAllowance
//                       setAllowances={setAllowances}
//                       allowances={allowances || []}
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </form>
//       </FormProvider>
//     </div>
//   );
// };

// export default TabContent3;

import { FormProvider, useForm } from "react-hook-form";
import InputTitle from "../../custom/InputTitle";
import CustomInputCheck from "../../form/CustomInputCheck";
import AddAccessories from "../../form/multiple/AddAccessories";
import AddAllowance from "../../form/multiple/AddAllowance";

interface Props {
  required?: boolean;
  handleChange: (name: string, value: string | number | boolean) => void;
  employeeFormData: Record<string, any>;
  highlights: { data: string }[];
  setHighlights: (val: { data: string }[]) => void;
  allowances: { title: string; amount: string }[];
  setAllowances: (val: { title: string; amount: string }[]) => void;
}

const TabContent3: React.FC<Props> = ({
  handleChange,
  employeeFormData,
  highlights,
  setHighlights,
  allowances,
  setAllowances,
}) => {
  const methods = useForm();

  return (
    <div className="w-full">
      <FormProvider {...methods}>
        <div className="w-full flex flex-col gap-6 p-6">
          {/* Salary Section */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">
              Compensation Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="w-full">
                <InputTitle title="Basic Salary" />
                <CustomInputCheck
                  type="number"
                  name="basicSalary"
                  placeHolder="Basic Salary"
                  defaultValue={employeeFormData.basicSalary || ""}
                  onChange={(value) => handleChange("basicSalary", value)}
                />
              </div>
            </div>
          </div>

          {/* Equipments & Allowances */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
              <InputTitle title="Equipments and Accessories" />
              <div className="mt-3">
                <AddAccessories
                  placeHolder="Enter equipment"
                  type="text"
                  required={false}
                  setHighlights={setHighlights}
                  highlights={highlights}
                />
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
              <InputTitle title="Allowances" />
              <div className="mt-3">
                <AddAllowance
                  setAllowances={setAllowances}
                  allowances={allowances || []}
                />
              </div>
            </div>
          </div>
          {/* trst */}
        </div>
      </FormProvider>
    </div>
  );
};

export default TabContent3;
