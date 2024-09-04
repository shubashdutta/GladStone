import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { getValue } from "../../utils/object";

import {  useSaveSettings } from "../../hooks/settings.hook";
import InputTitle from "../../components/custom/InputTitle";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import PATH from "../../constants/path";
import CustomSelect from "../../components/form/custom/CustomSelect";
import { languageOptions } from "../../constants/option";

const AccountSettings: React.FC = () => {
  const methods = useForm();
  const { mutateAsync: saveSettings } = useSaveSettings();


  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const formData = new FormData();
      formData.append("language", data.language);
      const response = await saveSettings(formData);
      showSuccessMessage(getValue(response, "message"));
      methods.reset();
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };

  const pages = [
    { name: "General Settings", path: `${PATH.settings}` },
    { name: "Account Settings", path: `${PATH.accountSettings}` },
  ];
  return (
    <>
      <h1 className="text-2xl font-semibold text-primary">Settings</h1>
      <div className="mb-10"></div>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="">
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <div className="w-full md:w-1/2 py-10">
              <InputTitle title="Language Settings" />
              <CustomSelect
                name="language"
                options={languageOptions}
                placeHolder="select language"
              />
            </div>
            <div className="w-full ">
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
    </>
  );
};

export default AccountSettings;
