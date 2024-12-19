/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useForm } from "react-hook-form";
import { CgClose } from "react-icons/cg";
import {
  useAddWorkPlan,
  useDeleteWorkPlan,
} from "../../../hooks/attendance/workPlan.hook";
import { useGetAllEmployee } from "../../../hooks/employee.hook";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";

interface PopupProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedWorkplan: any;
  selectedDay: any;
  selectedEmpid: any;
  isinLeave: boolean;
}

const Popup = ({
  isOpen,
  setIsOpen,
  selectedWorkplan,
  selectedDay,
  selectedEmpid,
  isinLeave,
}: PopupProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const createWorkPlan = useAddWorkPlan();
  const deleteWorkPlan = useDeleteWorkPlan();
  const allEmployeeDetails = useGetAllEmployee({ limit: 1000 });
  const { data: employeeData } = allEmployeeDetails;

  const handleCreateWorkPlan = (data: any) => {
    const requestBody = {
      employee: selectedEmpid,
      substitute: data.substitute,
      leaveDay: selectedDay,
    };
    createWorkPlan.mutate(requestBody, {
      onSuccess: () => {
        close();
        showSuccessMessage("WorkPlan updated");
      },
      onError: (err) => {
        close();
        showErrorMessage(err.message || "Failed to update WorkPlan");
      },
    });
  };

  const handleDeleteWorkPlan = () => {
    selectedWorkplan &&
      deleteWorkPlan.mutate(
        { id: selectedWorkplan._id },
        {
          onSuccess: () => {
            close();
            showSuccessMessage("WorkPlan Updated");
          },
          onError: () => showErrorMessage("Failed to delete WorkPlan"),
        }
      );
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
              className={`w-full m-6 max-w-md rounded-xl transition-all duration-75 ease-out  bg-surface px-2 pb-6`}
            >
              {isinLeave ? (
                <>
                  <div className="flex justify-between items-center pb-4">
                    <DialogTitle className="pl-2 m-0 pt-4 rounded-t-lg w-full font-semibold text-xl">
                      Are you sure you want to remove leave?
                    </DialogTitle>

                    <button
                      onClick={close}
                      className="pt-1 md:pt-2 pr-1 md:pr-2"
                    >
                      <CgClose className="" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between w-full pl-4 pr-20">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleDeleteWorkPlan();
                      }}
                      className="rounded-md w-max h-full p-2 text-white bg-red-500"
                    >
                      Remove Leave
                    </button>
                    <button className="rounded-md w-max h-full p-2 bg-slate-200">
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <div className="px-10">
                  {/* {choosesubstituteOpen && ( */}
                  <DialogTitle className="flex justify-center items-center m-0 pt-10 pb-10 rounded-t-lg w-full">
                    <h1 className="m-auto font-medium text-center text-xl">
                      Leave Substitute
                    </h1>
                    <button
                      onClick={close}
                      className="pt-1 md:pt-2 pr-1 md:pr-2"
                    >
                      <CgClose className="text-xl" />
                    </button>
                  </DialogTitle>
                  {/* )} */}
                  {/* {choosesubstituteOpen ? ( */}
                  <form
                    onSubmit={handleSubmit(handleCreateWorkPlan)}
                    className="flex flex-col gap-3"
                  >
                    {errors.substitute && (
                      <p className="text-red-500 text-xs">
                        *Select one employee
                      </p>
                    )}
                    <select
                      className="border-[#CACACA] py-3 pl-4 border rounded-md w-full text-slate-500 text-sm outline-none"
                      {...register("substitute", { required: true })}
                    >
                      <option selected hidden value="">
                        Select Substitute
                      </option>
                      <option value="">Working</option>
                      {employeeData?.employees?.results.map(
                        (employee: any, index: number) => (
                          <option key={index} value={employee._id}>
                            {employee.name}
                          </option>
                        )
                      )}
                    </select>
                    <div className="flex justify-between">
                      <button
                        type="submit"
                        className="bg-primary px-10 p-1 rounded-md w-max text-white"
                      >
                        OK
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    )
  );
};

export default Popup;
