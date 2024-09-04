import { IoCloseSharp } from "react-icons/io5";
import { useRef } from "react";

import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { useAddClient } from "../../../hooks/client.hook";
import { getValue } from "../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import Transition from "../../../lib/Transition";
import InputTitle from "../../custom/InputTitle";
import Button from "../../custom/Custombutton";
import CustomInput from "../../form/custom/CustomInput";
import { useGetAllJobs } from "../../../hooks/jobs.hook";
import CustomSelect from "../../form/custom/CustomSelect";

export interface Props {
  role: string;
  permission: string;
}

interface AddClientModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id?: string;
}

const AddClientModal: React.FC<AddClientModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);

  const methods = useForm();

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: addClient } = useAddClient();

  const { data: allJobs } = useGetAllJobs({
    limit: 100,
    page: 1,
  });

  const storeDepartments: any = [];
  allJobs &&
    allJobs?.jobs?.results?.map((item: any) => {
      const formatTourType = { label: item.title, value: item._id };
      storeDepartments.push(formatTourType);
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        clientName: data.clientName,
        jobType: data.jobType,
        suppliedManPower: data.suppliedManPower,
        workingHours: data.workingHours,
        workingDays: data.workingDays,
        holidays: data.holidays,
        payRate: data.payRate,
        monthlySalary: data.monthlySalary,
        state: data.state,
        city: data.city,
        street: data.street,
        area: data.area,
        taxNumber: data.taxNumber,
      };
      const response = await addClient(resData);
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
                    <div className="flex flex-col md:flex-row  gap-5">
                      <div className="w-full">
                        <InputTitle title="Client Name" />
                        <CustomInput
                          type="text"
                          name="clientName"
                          placeHolder="Client Name"
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Job Type" />
                        <CustomSelect
                          options={storeDepartments || []}
                          name="jobType"
                          placeHolder="Select JobType"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row  gap-5">
                      <div className="w-full">
                        <InputTitle title="Supplied Man Power" />
                        <CustomInput
                          type="number"
                          name="suppliedManPower"
                          placeHolder="Supplied Man Power"
                        />
                      </div>

                      <div className="w-full">
                        <InputTitle title="Working Hours" />
                        <CustomInput
                          type="number"
                          name="workingHours"
                          placeHolder="Working Hours"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row  gap-5">
                      <div className="w-full">
                        <InputTitle title="Working Days" />
                        <CustomInput
                          type="number"
                          name="workingDays"
                          placeHolder="Working Days"
                        />
                      </div>

                      <div className="w-full">
                        <InputTitle title="Holidays" />
                        <CustomInput
                          type="number"
                          name="holidays"
                          placeHolder="Holidays"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row  gap-5">
                      <div className="w-full">
                        <InputTitle title="Monthly Salary" />
                        <CustomInput
                          type="number"
                          name="monthlySalary"
                          placeHolder="Monthly Salary"
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Pay Rate" />
                        <CustomInput
                          type="number"
                          name="payRate"
                          placeHolder="Pay Rate"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row  gap-5">
                      <div className="w-full">
                        <InputTitle title="City" />
                        <CustomInput
                          type="text"
                          name="city"
                          placeHolder="City"
                        />
                      </div>

                      <div className="w-full">
                        <InputTitle title="State" />
                        <CustomInput
                          type="text"
                          name="state"
                          placeHolder="State"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row  gap-5">
                      <div className="w-full">
                        <InputTitle title="Street" />
                        <CustomInput
                          type="text"
                          name="street"
                          placeHolder="Street"
                        />
                      </div>

                      <div className="w-full">
                        <InputTitle title="Area" />
                        <CustomInput
                          type="text"
                          name="area"
                          placeHolder="Area"
                        />
                      </div>
                    </div>

                    <div className="w-full md:w-1/2">
                      <InputTitle title="Tax Number" />
                      <CustomInput
                        type="text"
                        name="taxNumber"
                        placeHolder="Tax Number"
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

export default AddClientModal;
