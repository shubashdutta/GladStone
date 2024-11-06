/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { CgClose } from "react-icons/cg";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { format } from "date-fns";
import {
  useAbsentEmployee,
  usePresentEmployee,
} from "../../hooks/attendance/attendance.hook";
interface PopupProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedWorkplan?: any;
  selectedDay?: any;
  selectedEmpid?: any;
  isinLeave?: boolean;
}

const PopupAttendance = ({
  isOpen,
  setIsOpen,
  selectedDay,
  selectedEmpid,
}: PopupProps) => {
  // const {
  //   register,
  //   handleSubmit,
  //   formState: { errors },
  // } = useForm();

  // const createWorkPlan = useAddWorkPlan();
  const { mutateAsync: presentEmp } = usePresentEmployee();
  const { mutateAsync: absentEmp } = useAbsentEmployee();

  const handleAbsent = async () => {
    try {
      const formatdate = format(selectedDay, "yyyy-MM-dd'T'HH:mm:ss");
      const res = {
        leaveType: "66fd10badba081507bf47385",
        duration: 1,
        startDate: formatdate,
        endDate: formatdate,
        employeeId: selectedEmpid,
      };
      await absentEmp(res);
      showSuccessMessage("Absent");
      close();
    } catch (error) {
      showErrorMessage("Failed to absent");
    }
  };
  const handlePresent = async () => {
    try {
      const formatdate = format(selectedDay, "yyyy-MM-dd'T'HH:mm:ss");
      const res = {
        checkIn: formatdate,
        checkOut: formatdate,
        employeeId: selectedEmpid,
      };
      await presentEmp(res);
      showSuccessMessage("Present");
      close();
    } catch (error) {
      showErrorMessage("Failed to present");
    }
  };

  // const handleCreateWorkPlan = (data: any) => {
  //   const requestBody = {
  //     employee: selectedEmpid,
  //     substitute: data.substitute,
  //     leaveDay: selectedDay,
  //   };
  //   createWorkPlan.mutate(requestBody, {
  //     onSuccess: () => {
  //       close();
  //       showSuccessMessage("WorkPlan updated");
  //     },
  //     onError: (err) => {
  //       close();
  //       showErrorMessage(err.message || "Failed to update WorkPlan");
  //     },
  //   });
  // };

  const close = () => {
    setIsOpen(false);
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
                {/* {choosesubstituteOpen && ( */}
                <DialogTitle className="flex justify-center items-center m-0 pt-10 pb-10 rounded-t-lg w-full">
                  <h1 className="m-auto font-medium text-center text-xl">
                    Attendance
                  </h1>
                  <button onClick={close} className="pt-1 md:pt-2 pr-1 md:pr-2">
                    <CgClose className="text-xl" />
                  </button>
                </DialogTitle>
                {/* )} */}
                {/* {choosesubstituteOpen ? ( */}
                <div className="flex flex-col gap-2 w-full items-center justify-center">
                  <button
                    className="w-52 bg-green-500 text-white rounded-md p-2"
                    onClick={() => handlePresent()}
                  >
                    Present
                  </button>
                  <button
                    className="w-52 bg-red-500 text-white rounded-md p-2"
                    onClick={() => handleAbsent()}
                  >
                    Absent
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
