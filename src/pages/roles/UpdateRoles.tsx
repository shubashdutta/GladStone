import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import {
  useGetSingleRolesDetails,
  useUpdateRolesDetails,
} from "../../hooks/role.hook";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import InputTitle from "../../components/custom/InputTitle";
import CustomInput from "../../components/form/custom/CustomInput";
import CustomCheckbox from "../../components/form/custom/CustomCheckbox";
import Button from "../../components/custom/Custombutton";
import { PERMISSIONS_LIST } from "../../config/permissions.config";
import { FaToggleOff, FaToggleOn } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PATH from "../../constants/path";

const UpdateRoles: React.FC = () => {
  const [toggle, setToggle] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  const methods = useForm();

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
      const response = await updateRole({ id: id!, body: resData });
      showSuccessMessage(getValue(response, "message"));
      navigate(`${PATH.role}`);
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
      <div className="relative bg-white rounded-lg shadow ">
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
                      name="scopes"
                      style={true}
                      defaultValue={getValue(details, "scopes")}
                      choiceData={PERMISSIONS_LIST}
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
                title={"Update Roles"}
                styles="bg-indigo-500 hover:bg-indigo-600 w-full text-white"
              />
            </div>
          </form>
        </FormProvider>
      </div>
    </>
  );
};

export default UpdateRoles;
