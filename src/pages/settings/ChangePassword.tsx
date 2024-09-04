import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { getValue } from "../../utils/object";
import { useGetSettings } from "../../hooks/settings.hook";
import InputTitle from "../../components/custom/InputTitle";
import CustomInput from "../../components/form/custom/CustomInput";
import Details from "../../components/settings/Details";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import PATH from "../../constants/path";
import { useChangePassword } from "../../hooks/auth.hook";

const ChangePassword: React.FC = () => {
  const methods = useForm();

  const { data: settingsDetails } = useGetSettings();
  const { mutateAsync: changePassword } = useChangePassword();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        oldPassword: data.oldPassword,
        password: data.newPassword,
        confirmPassword: data.confirmNewPassword,
      };
      const response = await changePassword(resData);
      showSuccessMessage(getValue(response, "message"));
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };

  const pages = [
    { name: "General Settings", path: `${PATH.settings}` },
    { name: "Change Password", path: `${PATH.changePassword}` },
  ];
  return (
    <>
      <h1 className="text-2xl font-semibold text-primary">Settings</h1>
      <Details data={settingsDetails && settingsDetails} />
      <div className="my-10 border p-5">
        <CustomPaginationTab pages={pages} />
        <Outlet />
        <div className="">
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
              <div className="w-full md:w-1/2 flex flex-col gap-5">
                <div className="w-full  flex flex-col gap-1">
                  <InputTitle title=" Old Password" />
                  <CustomInput
                    type="password"
                    name="oldPassword"
                    placeHolder="Old Password"
                  />
                </div>

                <div className="w-full flex flex-col gap-1">
                  <InputTitle title="New Password" />
                  <CustomInput
                    type="password"
                    name="newPassword"
                    placeHolder="New Password"
                  />
                </div>

                <div className="w-full flex flex-col gap-1">
                  <InputTitle title="Confirm New Password" />
                  <CustomInput
                    type="password"
                    name="confirmNewPassword"
                    placeHolder="Confirm New Password"
                  />
                </div>
              </div>

              <div className="w-full">
                <button
                  type="submit"
                  className="bg-primary text-white px-6 py-3 rounded-md mt-4 ml-auto"
                >
                  Save changes
                </button>
              </div>
            </form>
          </FormProvider>
        </div>
      </div>
    </>
  );
};

export default ChangePassword;
