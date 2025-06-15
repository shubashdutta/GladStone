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
import InputTitle from "../../../../components/custom/InputTitle";
import Button from "../../../../components/custom/Custombutton";
import StartDate from "../../../../components/custom/datepicker/StartDate";
import EndDate from "../../../../components/custom/datepicker/EndDate";
import AddExpenseItem from "../../../../components/form/Finance/AddExpensesItems";
import MultipleFile from "../../../../components/form/custom/CustomMultipleFiles";
import { useUpdateMedicalInsuranceStatus } from "../../../../hooks/legalprocess/medicalInsurance.hook";

export interface Props {
  role: string;
  permission: string;
}

interface MedicalInsuranceStatusChangeModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
}

const MedicalInsuranceStatusChangeModal: React.FC<
  MedicalInsuranceStatusChangeModalProps
> = ({ visible, isPending, onClose, setVisible, title, id }) => {
  const modalContent = useRef<HTMLDivElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [expenses, setExpenses] = useState<
    { description: string; category: string; amount: number }[]
  >([]);

  const methods = useForm();

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: updateStatus } = useUpdateMedicalInsuranceStatus();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const formData = new FormData();
      formData.append("issueDate", data.start_date);
      formData.append("expiryDate", data.end_date);
      selectedFiles.forEach((file) => {
        formData.append("documents", file);
      });
      const expensesData = expenses.map((exp) => ({
        title: exp.category,
        description: exp.description,
        amount: exp.amount,
      }));

      expensesData.forEach((expense: any) => {
        formData.append("expenses", JSON.stringify(expense));
      });

      const response = await updateStatus({ id: id, body: formData });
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
                <div className="w-full flex flex-col gap-5 px-12 py-7 ">
                  <div className="w-full">
                    <InputTitle title="Entry Date" />
                    <StartDate />
                  </div>

                  <div className="w-full">
                    <InputTitle title="Expiry Date" />
                    <EndDate />
                  </div>

                  <div className="w-full">
                    <InputTitle title="Expenses List" />
                    <AddExpenseItem
                      expenses={expenses}
                      setExpenses={setExpenses}
                    />
                  </div>
                  <div className="w-full">
                    <InputTitle title="files" />
                    <MultipleFile
                      selectedFiles={selectedFiles}
                      setSelectedFiles={setSelectedFiles}
                    />
                  </div>
                </div>

                <div className="items-center px-12 pb-6">
                  <Button
                    title={title}
                    styles="w-fit bg-primary text-base text-white px-8 py-2 rounded-xl"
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

export default MedicalInsuranceStatusChangeModal;
