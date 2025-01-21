import { IoCloseSharp } from "react-icons/io5";
import { useRef, useState } from "react";

import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { getValue } from "../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import Transition from "../../../lib/Transition";
import InputTitle from "../../custom/InputTitle";
import Button from "../../custom/Custombutton";
import CustomInput from "../../form/custom/CustomInput";
import { useGetAllStaff } from "../../../hooks/staff.hooks";
import CustomSelect from "../../form/custom/CustomSelect";
import StartDate from "../../custom/datepicker/StartDate";
import { priorityOptions } from "../../../constants/option";
import { useAddTask } from "../../../hooks/task.hook";
import CustomTextArea from "../../form/custom/CustomtextArea";
import MultipleFile from "../../form/custom/CustomMultipleFiles";

export interface Props {
  role: string;
  permission: string;
}

interface AddTaskModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id?: string;
}

const AddTaskModal: React.FC<AddTaskModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const modalContent = useRef<HTMLDivElement>(null);

  const methods = useForm();

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: addTask } = useAddTask();

  const { data: allStaffs } = useGetAllStaff({
    limit: 100,
    page: 1,
  });

  const storeStaffs: any = [];
  allStaffs &&
    allStaffs?.staffs?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeStaffs.push(formatTourType);
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("assignedTo", data.assignedTo);
      formData.append("dueDate", data.start_date);
      formData.append("priority", data.priority);
      formData.append("description", data.description);
      selectedFiles.forEach((file) => {
        formData.append("files", file);
      });
      const response = await addTask(formData);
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
            <div className="flex items-start justify-center px-5 py-2 border-b rounded-t bg-primary ">
              <h3 className="text-sm font-semibold text-white ">{title}</h3>
              <button
                type="button"
                className="text-white bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-xs  ml-auto inline-flex items-center absolute right-0 top-0 "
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
                    <div className="flex flex-col   gap-5">
                      <div className="w-full">
                        <InputTitle title="Task Title" />
                        <CustomInput
                          type="text"
                          name="title"
                          placeHolder="Task title"
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Task Description" />
                        <CustomTextArea
                          name="description"
                          placeHolder="Description"
                        />
                      </div>
                      <div className="flex gap-5 ">
                        <div className="w-1/2">
                          <CustomSelect
                            name="assignedTo"
                            options={storeStaffs}
                            placeHolder="Assign To Staff"
                          />
                        </div>
                        <div className="w-1/2">
                          <StartDate />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-5">
                        <div className="w-full">
                          <InputTitle title="Priority" />
                          <CustomSelect
                            name="priority"
                            options={priorityOptions}
                            placeHolder="priority"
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
                    </div>
                  </div>
                </div>
                <div className="items-center p-2 border-t border-gray-200 rounded-b ">
                  <Button
                    title={title}
                    styles="bg-primary hover:bg-primary-600 w-full text-white text-xs"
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

export default AddTaskModal;
