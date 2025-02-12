import { IoCloseSharp } from "react-icons/io5";
import { useRef } from "react";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import Transition from "../../../lib/Transition";
import Button from "../../../components/custom/Custombutton";
import CustomDatePicker from "../../../components/custom/datepicker/CstomDatePicker";
import { useAuthContext } from "../../../hooks/contextConsumer.hook";

export interface Props {
  role: string;
  permission: string;
}

interface AttendanceDurationProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  id?: string;
}

const AttendanceDurationModal: React.FC<AttendanceDurationProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
}) => {
  const { formDate, setFormDate, toDate, setToDate } = useAuthContext();
  const modalContent = useRef<HTMLDivElement>(null);
  const methods = useForm();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      setFormDate(data.fromDate);
      setToDate(data.toDate);
      showSuccessMessage("Duration set successfully.");
      setVisible(false);
      methods.reset();
    } catch (err) {
      showErrorMessage("An error occurred while setting the duration.");
    }
  };

  // Ensure formDate and toDate are defined or fallback to current date
  const currentDate = new Date();
  const validFormDate = formDate ? new Date(formDate) : currentDate;
  const validToDate = toDate ? new Date(toDate) : currentDate;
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
          className="bg-white  border border-transparent  overflow-auto max-w-xl w-full max-h-full rounded shadow-lg h-[400px] "
        >
          <div className="relative bg-white rounded-lg">
            <div className="flex items-start justify-between px-5 py-3 border-b rounded-t">
              <h3 className="text-xl font-semibold ">Select Duration</h3>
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
                  <div className="flex gap-5">
                    <div className="flex flex-col gap-2">
                      <span className="">From Date</span>
                      <CustomDatePicker
                        name="fromDate"
                        defaultValue={validFormDate}
                        maxval={currentDate} // Set max date to today
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <span>To Date</span>
                      <CustomDatePicker
                        name="toDate"
                        defaultValue={validToDate}
                        maxval={currentDate} // Set max date to the "From Date"
                      />
                    </div>
                  </div>
                  <div className="items-center justify-center flex mt-10">
                    <Button
                      title="Confirm date"
                      styles="bg-indigo-500 hover:bg-indigo-600 w-1/2 text-white"
                      disabled={isPending}
                    />
                  </div>
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </Transition>
    </>
  );
};

export default AttendanceDurationModal;
