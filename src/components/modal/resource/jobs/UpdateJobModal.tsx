import { IoCloseSharp } from "react-icons/io5";
import { useEffect, useRef, useState } from "react";
import { FieldValues, FormProvider, SubmitHandler } from "react-hook-form";
import { useClickOutside } from "../../../../hooks/useClickOutside";
import { getValue } from "../../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../../utils/toast";
import Transition from "../../../../lib/Transition";
import InputTitle from "../../../custom/InputTitle";
import CustomInput from "../../../form/custom/CustomInput";
import Button from "../../../custom/Custombutton";
import CustomSelect from "../../../form/custom/CustomSelect";
import CustomTextArea from "../../../form/custom/CustomtextArea";
import UploadImageAsFile from "../../../form/custom/CustomSingleImageAsFile";
import {
  useGetSingleJobDetails,
  useUpdateJobDetails,
} from "../../../../hooks/jobs.hook";
import { useGetAllDepartments } from "../../../../hooks/department.hook";
import { checkIfEmpty } from "../../../../utils/validation";

export interface Props {
  role: string;
  permission: string;
}

interface UpdateJobModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
}

const UpdateJobModal: React.FC<UpdateJobModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
  id,
  methods,
}) => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const modalContent = useRef<HTMLDivElement>(null);

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: updateClient } = useUpdateJobDetails();
  const { data: details } = useGetSingleJobDetails(id!);


  const { data: allDepartments } = useGetAllDepartments({
    limit: 100,
    page: 1,
  });

  const storeDepartments: any = [];
  allDepartments &&
    allDepartments?.departments?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeDepartments.push(formatTourType);
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.jobTitle);
      formData.append("department", data.department);
      formData.append("jobDescription", data.jobDescription);
      if (selectedImage) {
        formData.append("icon", selectedImage);
      }
      const response = await updateClient({ body: formData, id: id });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
      methods.reset();
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };

  useEffect(() => {
    const icon = getValue(details, "icon");
    if (!checkIfEmpty(icon)) {
      setSelectedImage(icon);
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
                    <div className="w-full">
                      <InputTitle title="Job Title" />
                      <CustomInput
                        type="text"
                        name="jobTitle"
                        placeHolder="Job Title"
                        defaultValue={getValue(details, "title")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Department" />
                      <CustomSelect
                        options={storeDepartments}
                        name="department"
                        placeHolder={"Select Department"}
                        defaultValue={getValue(details, "department._id")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Job Description" />
                      <CustomTextArea
                        name="jobDescription"
                        placeHolder="description "
                        defaultValue={getValue(details, "jobDescription")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Icon" />
                      <UploadImageAsFile
                        selectedImage={selectedImage}
                        setSelectedImage={setSelectedImage}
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

export default UpdateJobModal;
