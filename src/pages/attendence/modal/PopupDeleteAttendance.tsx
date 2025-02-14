/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dialog, DialogPanel } from "@headlessui/react";
import {
  useDeleteAttendance,
  useDeleteLeaveRequest,
} from "../../../hooks/attendance/attendance.hook";
import { useDeletePaidOff } from "../../../hooks/attendance/paidoff.hook";
interface PopupProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedWorkplan?: any;
  selectedDay?: any;
  selectedId?: any;
  isinLeave?: boolean;
  status?: any;
}

const PopupDeleteAttendance = ({
  isOpen,
  setIsOpen,
  selectedId,
  status,
}: PopupProps) => {
  const { mutateAsync: deleteAttendance } = useDeleteAttendance();
  const { mutateAsync: deleteLeave } = useDeleteLeaveRequest();
  const { mutateAsync: paidOff } = useDeletePaidOff();

  const handleDelete = async () => {
    if (status === "present") {
      try {
        await deleteAttendance({ id: selectedId }); // Call deleteAttendance if status is "present"
        console.log("Attendance deleted");
      } catch (error) {
        console.error("Error deleting attendance:", error);
      }
    } else if (status === "absent") {
      try {
        await deleteLeave({ id: selectedId }); // Call deleteLeave if status is "absent"
        console.log("Leave request deleted");
      } catch (error) {
        console.error("Error deleting leave request:", error);
      }
    } else if (status === "paidoff") {
      try {
        await paidOff({ id: selectedId }); // Call deleteLeave if status is "absent"
        console.log("Paid off Deleted");
      } catch (error) {
        console.error("Error deleting leave request:", error);
      }
    }

    setIsOpen(false); // Close the popup after the operation
  };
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
              className={` m-6 max-w-lg rounded-xl transition-all duration-75 ease-out  bg-surface px-5 pb-6 `}
            >
              <div className="">
                <h1 className=" w-auto  pt-4 rounded-t-lg  font-semibold text-xl ">
                  Are you sure you want to <br /> Delete Attendance?
                </h1>

                <div className="flex items-center justify-between w-full mt-3 ">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleDelete();
                    }}
                    className="rounded-md w-max h-full p-2 text-white bg-red-500"
                  >
                    Delete
                  </button>
                  <button
                    className="rounded-md w-max h-full p-2 bg-slate-200"
                    onClick={close}
                  >
                    Cancel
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

export default PopupDeleteAttendance;
