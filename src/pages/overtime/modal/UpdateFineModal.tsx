import { IoCloseSharp } from "react-icons/io5";
import { useRef, useState } from "react";
import { FieldValues, FormProvider, SubmitHandler } from "react-hook-form";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { getValue } from "../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import Transition from "../../../lib/Transition";
import { useGetAllEmployee } from "../../../hooks/employee.hook";
import InputTitle from "../../../components/custom/InputTitle";
import CustomInput from "../../../components/custom/CustomInput";
import Button from "../../../components/custom/Custombutton";
import {
  useGetSingleFineDetails,
  useUpdateFineDetails,
} from "../../../hooks/overtime/Fine.hook";
import CustomSelect from "../../../components/custom/CustomInputSelect";
import {
  useGetAllWorkstation,
  useGetAllWorkstationWithEmployee,
} from "../../../hooks/workstation.hook";
import { formatDate } from "../../../utils/date";

export interface Props {
  role: string;
  permission: string;
}

interface UpdateFineModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
}

const UpdateFineModal: React.FC<UpdateFineModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
  id,
  methods,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);
  const [selectedValue, setSelectedValue] = useState("");

  const { data: allEmployee } = useGetAllEmployee({
    limit: 1000,
    page: 1,
  });

  const { data: workstation } = useGetAllWorkstation({
    page: 1,
    limit: 100,
  });
  const workstationData = (workstation?.workstations?.results || [])?.map(
    (work: any) => ({
      label: work?.name,
      value: work?._id,
    })
  );
  const storeEmployee: any = [];
  allEmployee &&
    allEmployee?.employees?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeEmployee.push(formatTourType);
    });

  useClickOutside(modalContent, visible, setVisible);
  const { data: allEmployeeData } = useGetAllWorkstationWithEmployee({
    page: 1,
    limit: 1000,
    refetchData: true,
    filter: selectedValue ? `{"workStation":"${selectedValue}"}` : "",
  });
  const employeeData = (allEmployeeData?.workstations || [])[0]?.employees?.map(
    (work: any) => ({
      label: work?.name,
      value: work?._id,
    })
  );
  const { mutateAsync: updateFine } = useUpdateFineDetails();
  const { data: details } = useGetSingleFineDetails(id!);

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        employee: details?.fine?.employee?._id,
        amount: data.amount,
        reason: data.reason,
      };
      const response = await updateFine({ id: id, body: resData });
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
                    <div className="flex flex-col  gap-5">
                      <div className="w-full">
                        <InputTitle title="Workstation" />
                        <CustomSelect
                          options={workstationData || []}
                          name="workStation"
                          placeHolder="Select Workstation"
                          defaultValue={details?.fine?.workStation}
                          handleChange={setSelectedValue}
                          setSelectValue={setSelectedValue}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Employee" />
                        <CustomSelect
                          options={employeeData || []}
                          name="employee"
                          placeHolder="Select Employee"
                          defaultValue={details?.fine?.employee?._id}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Date" />

                        <CustomInput
                          name="fineDate"
                          placeHolder="Select Date"
                          type="date"
                          defaultValue={formatDate(details?.fine?.fineDate)}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Amount" />
                        <CustomInput
                          name="amount"
                          placeHolder="Enter Amount"
                          type="number"
                          defaultValue={details?.fine?.amount}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Reason" />
                        <CustomInput
                          name="reason"
                          placeHolder="Enter reason"
                          type="text"
                          defaultValue={details?.fine?.reason}
                        />
                      </div>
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

export default UpdateFineModal;
