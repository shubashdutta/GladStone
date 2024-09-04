import { IoCloseSharp } from "react-icons/io5";
import { useEffect, useRef, useState } from "react";

import { FieldValues, FormProvider, SubmitHandler } from "react-hook-form";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { getValue } from "../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import Transition from "../../../lib/Transition";
import InputTitle from "../../custom/InputTitle";
import Button from "../../custom/Custombutton";
import CustomInput from "../../form/custom/CustomInput";
import CustomTextArea from "../../form/custom/CustomtextArea";
import CustomSelect from "../../form/custom/CustomSelect";
import StartDate from "../../custom/datepicker/StartDate";
import { priorityOptions } from "../../../constants/option";
import {
  useGetSingleTaskDetails,
  useUpdateTaskDetails,
} from "../../../hooks/task.hook";
import { checkIfEmpty } from "../../../utils/validation";
import { useGetAllStaff } from "../../../hooks/staff.hooks";
import MultipleFile from "../../form/custom/CustomMultipleFiles";

export interface Props {
  role: string;
  permission: string;
}

interface UpdateTaskModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
}

const UpdateTaskModal: React.FC<UpdateTaskModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
  id,
  methods,
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const modalContent = useRef<HTMLDivElement>(null);
  useClickOutside(modalContent, visible, setVisible);
  const { mutateAsync: updateTask } = useUpdateTaskDetails();
  const { data: details } = useGetSingleTaskDetails(id!);

  const { data: allStaffs } = useGetAllStaff({
    limit: 100,
    page: 1,
  });

  const storeStaff: any = [];
  allStaffs &&
    allStaffs?.staffs?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeStaff.push(formatTourType);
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
      const response = await updateTask({ id: id, body: formData });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
      methods.reset();
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };

  useEffect(() => {
    if (!checkIfEmpty(details)) {
      setSelectedFiles(getValue(details, "files"));
    }
  }, [details]);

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
                    <div className="flex flex-col   gap-5">
                      <div className="w-full">
                        <InputTitle title="Task Title" />
                        <CustomInput
                          type="text"
                          name="title"
                          placeHolder="Task title"
                          defaultValue={getValue(details, "title")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Task Description" />
                        <CustomTextArea
                          name="description"
                          placeHolder="Description"
                          defaultValue={getValue(details, "description")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Staff" />
                        <CustomSelect
                          name="assignedTo"
                          options={storeStaff}
                          placeHolder="Assign To Staff"
                          defaultValue={getValue(details, "assignedTo._id")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Due Date" />
                        <StartDate
                          defaultValue={getValue(details, "dueDate")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Priority" />
                        <CustomSelect
                          name="priority"
                          options={priorityOptions}
                          placeHolder="priority"
                          defaultValue={getValue(details, "priority")}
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

export default UpdateTaskModal;
