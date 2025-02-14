/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { CgClose } from "react-icons/cg";
import { formatDate } from "../../../utils/date";
import {
  useAbsentEmployee,
  usePresentEmployee,
} from "../../../hooks/attendance/attendance.hook";

import InputTitle from "../../../components/custom/InputTitle";
import { useGetAllLeave } from "../../../hooks/leave/leaveRequest.hook";
import { useState } from "react";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { showErrorMessage } from "../../../utils/toast";
import { useCreatePaidOff } from "../../../hooks/attendance/paidoff.hook";

interface PopupProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedWorkplan?: any;
  selectedDay?: any;
  selectedEmpid?: any;
  isinLeave?: boolean;
  hidePresent?: boolean;
}
const PopupAttendance = ({
  isOpen,
  setIsOpen,
  selectedDay,
  selectedEmpid,
  hidePresent,
}: PopupProps) => {
  // const {
  //   register,
  //   handleSubmit,
  //   formState: { errors },
  // } = useForm();

  // const createWorkPlan = useAddWorkPlan();
  const { mutateAsync: presentEmp } = usePresentEmployee();
  const { mutateAsync: paidOff } = useCreatePaidOff();
  const { mutateAsync: absentEmp, isSuccess } = useAbsentEmployee();
  const { data: leaveData } = useGetAllLeave({});

  const methods = useForm();

  const [confirmLeave, setConfirmLeave] = useState(false);
  const leaveOptions = leaveData?.leaves?.results?.map((item: any) => ({
    label: item?.type,
    value: item?._id,
  }));
  const [selectedLeave, setSelectedLeave] = useState<any>(
    leaveOptions?.length ? leaveOptions[0]?.value : null
  );
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedLeave(event.target.value);
  };
  const handleAbsent = async () => {
    if (confirmLeave) {
      try {
        // const fromDates = formatDate(fromDate, "YYYY-MM-DD");
        // const toDates = formatDate(toDate, "YYYY-MM-DD");
        const currentTimes = formatDate(selectedDay, "YYYY-MM-DD");
        const res = {
          leaveType: selectedLeave,
          startDate: currentTimes,
          endDate: currentTimes,
          employeeId: selectedEmpid,
        };
        await absentEmp(res);
        if (isSuccess) {
          close();
        }
      } catch (error) {
        console.error(error);
        showErrorMessage(
          "An error occurred while processing the absent request."
        );
      }
    }
  };
  const handlePaidOff = async () => {
    try {
      const selectedDays = formatDate(selectedDay, "YYYY-MM-DD");
      // const currentTime = new Date().toLocaleTimeString("en-GB", {
      //   hour12: false,
      // });
      // const formatdate = `${selectedDays}T${currentTime}`;
      const res = {
        // checkIn: formatdate,
        // checkOut: formatdate,
        startDate: selectedDays,
        endDate: selectedDays,
        employee: selectedEmpid,
      };
      await paidOff(res);
      close();
    } catch (error) {
      console.error(error);
    }
  };
  const onSubmit: SubmitHandler<FieldValues> = async () => {
    try {
      // const fromDate = data.fromDateAttendance;
      // const toDate = data.toDateAttendance;
      await handleAbsent();
      close();

      methods.reset();
    } catch (err) {
      showErrorMessage("An error occurred while setting the duration.");
    }
  };

  const handlePresent = async () => {
    try {
      const selectedDays = formatDate(selectedDay, "YYYY-MM-DD");
      // const currentTime = new Date().toLocaleTimeString("en-GB", {
      //   hour12: false,
      // });
      // const formatdate = `${selectedDays}T${currentTime}`;
      const res = {
        // checkIn: formatdate,
        // checkOut: formatdate,
        date: selectedDays,
        employee: selectedEmpid,
      };
      await presentEmp(res);
      close();
    } catch (error) {
      console.error(error);
    }
  };

  const close = () => {
    setIsOpen(false);
    setConfirmLeave(false);
  };

  return (
    isOpen && (
      <Dialog
        open={isOpen}
        as="div"
        className="relative z-20 focus:outline-none transition-all"
        onClose={close}
      >
        <div className="z-10 fixed inset-0 flex justify-center bg-black/12 bg-black/40 backdrop-blur-sm w-full overflow-y-auto">
          <div className="flex justify-center items-center p-4 w-full min-h-full">
            <DialogPanel
              className={`w-full m-6 max-w-md rounded-xl transition-all duration-75 ease-out  bg-surface px-2 pb-6`}
            >
              <div className="px-10">
                <DialogTitle className="flex justify-center items-center m-0 pt-10 pb-10 rounded-t-lg w-full">
                  <h1 className="m-auto font-medium text-center text-xl">
                    Attendance
                  </h1>
                  <button onClick={close} className="pt-1 md:pt-2 pr-1 md:pr-2">
                    <CgClose className="text-xl" />
                  </button>
                </DialogTitle>

                <div className="flex flex-col gap-2 w-full items-center justify-center">
                  {!confirmLeave && !hidePresent && (
                    <button
                      className="w-52 bg-green-500 text-white rounded-md p-2"
                      onClick={() => handlePresent()}
                    >
                      Present
                    </button>
                  )}
                  {confirmLeave && (
                    <>
                      <div>
                        <FormProvider {...methods}>
                          <form onSubmit={methods.handleSubmit(onSubmit)}>
                            <div className="w-52">
                              <InputTitle title="Leave Type" />
                              <select
                                id="leave-select"
                                required
                                value={selectedLeave || ""}
                                onChange={handleChange}
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                              >
                                <option value="" disabled>
                                  Choose a leave type
                                </option>
                                {leaveOptions.map((option: any) => (
                                  <option
                                    key={option.value}
                                    value={option.value}
                                  >
                                    {option.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                            {/* <InputTitle title="form" />
                            <CustomDatePicker
                              name="fromDateAttendance"
                              defaultValue={new Date()}
                            />
                            <InputTitle title="to" />
                            <CustomDatePicker
                              name="toDateAttendance"
                              defaultValue={new Date()}
                            /> */}
                            <button
                              className="w-52 bg-red-500 text-white rounded-md p-2 my-2"
                              onClick={() => {
                                setConfirmLeave(true);
                              }}
                              type="submit"
                            >
                              {confirmLeave ? "Confirm Absent" : "Absent"}
                            </button>
                          </form>
                        </FormProvider>
                      </div>
                    </>
                  )}
                  {!confirmLeave && !hidePresent && (
                    <button
                      className="w-52 bg-yellow-500 text-white rounded-md p-2"
                      onClick={() => handlePaidOff()}
                    >
                      Paid Off
                    </button>
                  )}

                  <button
                    className={`w-52 ${
                      !confirmLeave ? "bg-red-500" : "bg-primary"
                    } text-white rounded-md p-2`}
                    onClick={() => setConfirmLeave(!confirmLeave)}
                  >
                    {!confirmLeave ? " Absent" : " Cancel Absent"}
                  </button>
                </div>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    )
  );
};

export default PopupAttendance;
