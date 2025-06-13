import { IoCloseSharp } from "react-icons/io5";
import { useRef } from "react";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
// import { useClickOutside } from "../../../hooks/useClickOutside";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import { getValue } from "../../../utils/object";
import Transition from "../../../lib/Transition";
import InputTitle from "../../../components/custom/InputTitle";
import CustomInput from "../../../components/form/custom/CustomInput";
import Button from "../../../components/custom/Custombutton";
import { useGetAllEmployee } from "../../../hooks/employee.hook";
import { useAddManualSalary } from "../../../hooks/payroll/manualSalary.hook";
import CustomReactSelect from "@/components/custom/CustomReactSelect";

export interface Props {
  role: string;
  permission: string;
}

interface RequestAdvanceSalaryModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
}

const RequestAdvanceSalary: React.FC<RequestAdvanceSalaryModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);
  const methods = useForm();
  const { data: allEmployee } = useGetAllEmployee({
    limit: 1000,
    page: 1,
  });

  const { mutateAsync: addAdvanceSalary } = useAddManualSalary();

  const storeEmployee: any = [];
  allEmployee &&
    allEmployee?.employees?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeEmployee.push(formatTourType);
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        requestedDate: data.requestedDate,
        approvedAmount: data.requestedAmount,
        requestedAmount: data.requestedAmount,
        employee: data.employee,
      };
      const response = await addAdvanceSalary(resData);
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
      methods.reset();
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };

  return (
    <>
      {/* Backdrop Transition - Add click handler */}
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
        onClick={(e: React.MouseEvent) => {
          if (e.target === e.currentTarget) {
            setVisible(false);
          }
        }}
      />

      {/* Modal Content Transition */}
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
          // onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="relative bg-white rounded-lg shadow">
            <div className="flex items-start justify-between p-5 border-b rounded-t">
              <h3 className="text-xl font-semibold">{title}</h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center"
                onClick={onClose}
              >
                <IoCloseSharp className="text-3xl" />
              </button>
            </div>

            {/* Form Content */}
            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(onSubmit)}>
                <div className="w-full flex flex-col gap-5 px-12 py-7">
                  {/* Date Input */}
                  <div className="w-full pb-2">
                    <InputTitle title="Date" />
                    <CustomInput
                      name="requestedDate"
                      placeHolder="Select Date"
                      type="date"
                    />
                  </div>

                  {/* Amount Input */}
                  <div className="w-full">
                    <InputTitle title="Advance Amount" />
                    <CustomInput
                      type="text"
                      name="requestedAmount"
                      placeHolder="Advance amount"
                    />
                  </div>

                  {/* Employee Select - Modified */}
                  <div className="w-full">
                    <InputTitle title="Employee" />
                    <CustomReactSelect
                      name="employee"
                      placeholder="Select Employee"
                      options={storeEmployee || []}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="items-center border-t p-5">
                  <Button
                    title={"Submit"}
                    styles="w-full bg-primary text-base text-white"
                    disabled={isPending}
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

export default RequestAdvanceSalary;
