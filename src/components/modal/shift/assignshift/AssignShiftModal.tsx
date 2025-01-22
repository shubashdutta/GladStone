import { IoCloseSharp } from "react-icons/io5";
import { useRef } from "react";

import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { useClickOutside } from "../../../../hooks/useClickOutside";
import {
  useAddAssignShift,
  useGetAllShift,
} from "../../../../hooks/shift/shifts.hook";
import { getValue } from "../../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../../utils/toast";
import Transition from "../../../../lib/Transition";
import InputTitle from "../../../custom/InputTitle";
import Button from "../../../custom/Custombutton";
import CustomSelect from "../../../form/custom/CustomSelect";
import StartDate from "../../../custom/datepicker/StartDate";
import { useGetAllEmployee } from "../../../../hooks/employee.hook";
import { useGetAllClient } from "../../../../hooks/client.hook";
import { useGetAllWorkstation } from "../../../../hooks/workstation.hook";
import { overtimeOptions } from "../../../../constants/data";

export interface Props {
  role: string;
  permission: string;
}

interface AssignShiftsModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id?: string;
}

const AssignShiftsModal: React.FC<AssignShiftsModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);

  const methods = useForm();

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: addAssignShifts } = useAddAssignShift();

  const { data: allEmployee } = useGetAllEmployee({
    limit: 1000,
    page: 1,
  });

  const { data: allShift } = useGetAllShift({
    limit: 100,
    page: 1,
  });

  const { data: allClient } = useGetAllClient({
    limit: 100,
    page: 1,
  });

  const { data: allWorkstation } = useGetAllWorkstation({
    limit: 100,
    page: 1,
  });

  const storeEmployee: any = [];
  allEmployee &&
    allEmployee?.employees?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeEmployee.push(formatTourType);
    });

  const storeClient: any = [];
  allClient &&
    allClient?.clients?.results?.map((item: any) => {
      const formatTourType = { label: item.clientName, value: item._id };
      storeClient.push(formatTourType);
    });

  const storeShifts: any = [];
  allShift &&
    allShift?.shifts?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeShifts.push(formatTourType);
    });

  const storeWorkstations: any = [];
  allWorkstation &&
    allWorkstation?.workstations?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeWorkstations.push(formatTourType);
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        employee: data.employee,
        client: data.client,
        shift: data.shift,
        workStation: data.workStation,
        implementDate: data.start_date,
        overTime: Number(data.overTime),
      };
      const response = await addAssignShifts(resData);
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
            <div className="flex items-start justify-between px-5 py-3  rounded-t ">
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
                <div className="w-full flex flex-col gap-4 px-6">
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col   gap-5">
                      <div className="w-full">
                        <InputTitle title="Employee" />
                        <CustomSelect
                          options={storeEmployee || []}
                          name="employee"
                          placeHolder="Select Employee"
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Client" />
                        <CustomSelect
                          options={storeClient || []}
                          name="client"
                          placeHolder="Select Client"
                        />
                      </div>
                      <div className="w-full justify-between flex gap-2">
                        <div className="w-full ">
                          <InputTitle title="Over Time" />
                          <CustomSelect
                            options={overtimeOptions || []}
                            name="overTime"
                            placeHolder="Select Duration"
                          />
                        </div>
                        <div className="w-full">
                          <InputTitle title="Date" />
                          <StartDate />
                        </div>

                        <div className="w-full">
                          <InputTitle title="Shift" />
                          <CustomSelect
                            options={storeShifts || []}
                            name="shift"
                            placeHolder="Select Shift"
                          />
                        </div>
                      </div>

                      <div className="w-full">
                        <InputTitle title="WorkStation" />
                        <CustomSelect
                          options={storeWorkstations || []}
                          name="workStation"
                          placeHolder="Select workstation"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="items-center p-6  border-gray-200 rounded-b ">
                  <Button
                    title={title}
                    styles="bg-primary hover:bg-indigo-600 w-full text-white"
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

export default AssignShiftsModal;
