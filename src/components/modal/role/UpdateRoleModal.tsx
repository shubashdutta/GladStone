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
import {
  useGetSingleRolesDetails,
  useUpdateRolesDetails,
} from "../../../hooks/role.hook";
import CustomCheckbox from "../../form/custom/CustomCheckbox";
import { permissionData } from "../../../constants/permission";
import { FaToggleOn } from "react-icons/fa6";
import { FaToggleOff } from "react-icons/fa";

export interface Props {
  role: string;
  permission: string;
}

interface UpdateRoleModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
}

const UpdateRoleModal: React.FC<UpdateRoleModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
  id,
  methods,
}) => {
  const [toggle, setToggle] = useState(false);
  const modalContent = useRef<HTMLDivElement>(null);

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: updateRole } = useUpdateRolesDetails();
  const { data: details } = useGetSingleRolesDetails(id!);

  const handleToggle = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setToggle((prev) => !prev);
  };
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        label: data.label,
        scopes: data.scopes,
        adminAccess: toggle,
      };
      const response = await updateRole({ id: id, body: resData });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
      methods.reset();
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };

  useEffect(() => {
    setToggle(getValue(details, "adminAccess"));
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
                        <InputTitle title="Role Name" />
                        <CustomInput
                          type="text"
                          name="label"
                          placeHolder="Role Name"
                          defaultValue={getValue(details, "label")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Permissions" />
                        <CustomCheckbox
                          name="scopes" // Use the name without brackets
                          style={true}
                          defaultValue={getValue(details, "scopes")}
                          choiceData={permissionData}
                        />
                      </div>

                      <div className="w-full">
                        <InputTitle title="Admin Access" />
                        {toggle ? (
                          <FaToggleOn
                            className="h-7 w-7 text-blue-500"
                            onClick={(e) => handleToggle(e)}
                          />
                        ) : (
                          <FaToggleOff
                            className="h-7 w-7 text-red-500"
                            onClick={(e) => handleToggle(e)}
                          />
                        )}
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

export default UpdateRoleModal;
