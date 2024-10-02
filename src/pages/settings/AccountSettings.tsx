import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { getValue } from "../../utils/object";

import { useSaveSettings } from "../../hooks/settings.hook";
import InputTitle from "../../components/custom/InputTitle";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import PATH from "../../constants/path";

import UploadImageAsFile from "../../components/form/custom/CustomSingleImageAsFile";
import { useState } from "react";
import CustomInput from "../../components/form/custom/CustomInput";

const AccountSettings: React.FC = () => {
  const methods = useForm();
  const { mutateAsync: saveSettings } = useSaveSettings();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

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
    { name: "Update Profile", path: `${PATH.accountSettings}` },

    { name: "Change Password", path: `${PATH.changePasswordAccount}` },
  ];
  return (
    <>
      <h1 className="text-2xl font-semibold text-primary">Account Settings</h1>
      <div className="mb-5"></div>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-5">
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <div className="flex gap- items-center ">
              <div className="flex w-24">
                <InputTitle title="Picture" />
              </div>

              <UploadImageAsFile
                selectedImage={selectedImage}
                setSelectedImage={setSelectedImage}
                style="w-[100px] h-[90px] rounded-full  p-5"
                preStyle="w-[100px] h-[90px] "
                iconSize={20}
              />
            </div>
            <div className="flex gap-5 w-1/2 items-center my-5">
              <div className="flex w-24">
                <InputTitle title="Name" />
              </div>
              <CustomInput name="name" placeHolder="Enter Name" type="text" />
            </div>
            <div className="flex gap-5 w-1/2 items-center my-5">
              <div className=" w-24 ">
                <InputTitle title="Email ID" />
              </div>
              <CustomInput
                name="name"
                placeHolder="Enter email id"
                type="text"
              />
            </div>{" "}
            <div className="flex gap-5 w-1/2 items-center my-5">
              <div className=" w-24 text-nowrap">
                <InputTitle title="Phone No." />
              </div>
              <CustomInput
                name="name"
                placeHolder="Enter phone no"
                type="text"
              />
            </div>{" "}
            <div className="flex gap-5 w-1/2 items-center my-5">
              <div className=" w-24 text-nowrap">
                <InputTitle title="Address" />
              </div>
              <CustomInput
                name="name"
                placeHolder="Enter address"
                type="text"
              />
            </div>{" "}
            <div className="flex gap-5 w-1/2 items-center my-5">
              <div className=" w-24 text-nowrap">
                <InputTitle title="Desigation" />
              </div>
              <CustomInput
                name="name"
                placeHolder="Enter designation"
                type="text"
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
