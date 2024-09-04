import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { getValue } from "../../utils/object";
import { useEffect, useState } from "react";

import {
  useGetSettings,
  useSaveSettings,
  useUpdateSettingsDetails,
} from "../../hooks/settings.hook";
import InputTitle from "../../components/custom/InputTitle";
import UploadImageAsFile from "../../components/form/custom/CustomSingleImageAsFile";
import CustomInput from "../../components/form/custom/CustomInput";
import Details from "../../components/settings/Details";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import PATH from "../../constants/path";
import { checkIfEmpty } from "../../utils/validation";

const Settings: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const methods = useForm();
  const { mutateAsync: saveSettings } = useSaveSettings();
  const { mutateAsync: updateSettings } = useUpdateSettingsDetails();
  const { data: settingsDetails } = useGetSettings();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const formData = new FormData();
      formData.append("name", data.companyname);
      formData.append("country", data.country);
      formData.append("state", data.state);
      formData.append("city", data.city);
      formData.append("zipCode", data.zipcode);
      formData.append("street", data.street);
      formData.append("phoneNumber", data.phonenumber);
      formData.append("email", data.email);
      if (selectedImage) {
        formData.append("logo", selectedImage);
      }

      if (checkIfEmpty(settingsDetails)) {
        const response = await saveSettings(formData);
        showSuccessMessage(getValue(response, "message"));
        methods.reset();
      } else {
        const response = await updateSettings({
          id: getValue(settingsDetails, "_id"),
          body: formData,
        });
        showSuccessMessage(getValue(response, "message"));
        methods.reset();
      }
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };

  useEffect(() => {
    if (!checkIfEmpty(settingsDetails)) {
      setSelectedImage(getValue(settingsDetails, "logo"));
    }
  }, [settingsDetails]);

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
              <div className="flex flex-col gap-5">
                <div className="w-full md:w-1/2 flex flex-col gap-1">
                  <InputTitle title="Logo" />
                  <UploadImageAsFile
                    selectedImage={selectedImage}
                    setSelectedImage={setSelectedImage}
                  />
                </div>
                <div className="w-full md:w-1/2 flex flex-col gap-1">
                  <InputTitle title=" Company Name" />
                  <CustomInput
                    type="text"
                    name="companyname"
                    placeHolder="Company Name"
                    defaultValue={getValue(settingsDetails, "name")}
                  />
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-1">
                  <InputTitle title=" Country" />
                  <CustomInput
                    type="text"
                    name="country"
                    placeHolder="UAE"
                    defaultValue={getValue(settingsDetails, "country")}
                  />
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-1">
                  <InputTitle title="State" />
                  <CustomInput
                    type="text"
                    name="state"
                    placeHolder="state"
                    defaultValue={getValue(settingsDetails, "city")}
                  />
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-1">
                  <InputTitle title="City" />
                  <CustomInput
                    type="text"
                    name="city"
                    placeHolder="City"
                    defaultValue={getValue(settingsDetails, "state")}
                  />
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-1">
                  <InputTitle title="Street" />
                  <CustomInput
                    type="text"
                    name="street"
                    placeHolder="Street"
                    defaultValue={getValue(settingsDetails, "street")}
                  />
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-1">
                  <InputTitle title="Zip Code" />
                  <CustomInput
                    type="number"
                    name="zipcode"
                    placeHolder="zipcode"
                    defaultValue={getValue(settingsDetails, "zipCode")}
                  />
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-1">
                  <InputTitle title="Phone Number" />
                  <CustomInput
                    type="text"
                    name="phonenumber"
                    placeHolder="+977 98989898"
                    defaultValue={getValue(settingsDetails, "phoneNumber")}
                  />
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-1">
                  <InputTitle title="Email" />
                  <CustomInput
                    type="email"
                    name="email"
                    placeHolder="abc@gmail.com"
                    defaultValue={getValue(settingsDetails, "email")}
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

export default Settings;
