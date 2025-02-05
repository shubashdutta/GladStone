import { IoCloseSharp } from "react-icons/io5";
import { useRef } from "react";
import { FieldValues, FormProvider, SubmitHandler } from "react-hook-form";
import { useClickOutside } from "../../../hooks/useClickOutside";
import {
  useGetSinglePayrollDetails,
  useUpdatePayrollDetails,
} from "../../../hooks/payroll/monthlyPayroll.hook";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import { getValue } from "../../../utils/object";
import Transition from "../../../lib/Transition";
import InputTitle from "../../../components/custom/InputTitle";
import CustomInput from "../../../components/form/custom/CustomInput";
import Button from "../../../components/custom/Custombutton";

export interface Props {
  role: string;
  permission: string;
}

interface UpdatePayrollDataModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
}

const UpdatePayrollDataModal: React.FC<UpdatePayrollDataModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
  id,
  methods,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: updateClient } = useUpdatePayrollDetails();
  const { data: details } = useGetSinglePayrollDetails(id!);

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        workingDays: data.workingDays,
        absenceDays: data.absenceDays,
        advanceSalaryAmount: data.advanceSalary,
        fine: data.fine,
        basicSalary: data.basicSalary,
        allowance: data.allowance,
        extraHours: data.extraHours,
      };
      const response = await updateClient({ body: resData, id: id });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
      methods.reset();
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
          className="bg-white  border border-transparent  overflow-auto max-w-xl w-full max-h-full rounded shadow-lg"
        >
          <div className="relative bg-white rounded-lg shadow ">
            <div className="flex items-start justify-between p-5 border-b rounded-t ">
              <h3 className="text-xl font-semibold ">{title}</h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center "
                data-modal-toggle="add-user-modal"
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
                      <InputTitle title="Working Days" />
                      <CustomInput
                        type="number"
                        name="workingDays"
                        placeHolder="Working Days"
                        defaultValue={getValue(details, "workingDays") || 0}
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Absence Days" />
                      <CustomInput
                        type="number"
                        name="absenceDays"
                        placeHolder="Absence Days"
                        defaultValue={getValue(details, "absenceDays") || 0}
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Advance Salary Amount " />
                      <CustomInput
                        type="number"
                        name="advanceSalary"
                        placeHolder="Advance Salary Amount "
                        defaultValue={getValue(details, "advanceSalary") || 0}
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Fine " />
                      <CustomInput
                        type="number"
                        name="fine"
                        placeHolder="Fine"
                        defaultValue={getValue(details, "fine") || 0}
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Basic Salary " />
                      <CustomInput
                        type="number"
                        name="basicSalary"
                        placeHolder="Basic Salary "
                        defaultValue={getValue(details, "basicSalary") || 0}
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Allowance " />
                      <CustomInput
                        type="number"
                        name="allowance"
                        placeHolder="Allowance "
                        defaultValue={getValue(details, "allowance") || 0}
                      />
                    </div>

                    <div className="w-full">
                      <InputTitle title="Extra Hours " />
                      <CustomInput
                        type="number"
                        name="extraHours"
                        placeHolder=" Extra Hours "
                        defaultValue={getValue(details, "extraHours") || 0}
                      />
                    </div>
                  </div>
                </div>
                <div className="items-center p-6 border-t border-gray-200 rounded-b ">
                  <Button
                    title={title}
                    styles="bg-indigo-500 hover:bg-indigo-600 w-full text-white"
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

export default UpdatePayrollDataModal;
