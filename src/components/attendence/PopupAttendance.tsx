/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { CgClose } from "react-icons/cg";
import { formatDate } from "../../utils/date";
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
  console.log({ selecteddate: selectedDay });

  // const createWorkPlan = useAddWorkPlan();
  const { mutateAsync: presentEmp } = usePresentEmployee();
  const { mutateAsync: absentEmp } = useAbsentEmployee();

  const handleAbsent = async () => {
    try {
      const formatdate = formatDate(selectedDay, "YYYY-MM-YYYY-MM-DDTHH:mm:ss");
      const res = {
        leaveType: "66fd10badba081507bf47385",
        duration: 1,
        startDate: formatdate,
        endDate: formatdate,
        employeeId: selectedEmpid,
      };
      await absentEmp(res);

      close();
    } catch (error) {}
  };
  const handlePresent = async () => {
    try {
      const selectedDays = formatDate(selectedDay, "YYYY-MM-DD");
      const currentTime = new Date().toLocaleTimeString("en-GB", {
        hour12: false,
      });
      const formatdate = `${selectedDays}T${currentTime}`;
      console.log("Formatted Date:", formatdate); // This will print the formatted date to the console
      const res = {
        checkIn: formatdate,
        checkOut: formatdate,
        employeeId: selectedEmpid,
      };
      await presentEmp(res);
      close();
    } catch (error) {
      console.error(error);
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
