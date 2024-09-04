import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { getValue } from "../../utils/object";
import { useState } from "react";
import InputTitle from "../custom/InputTitle";
import UploadImageAsFile from "../form/custom/CustomSingleImageAsFile";
import CustomInput from "../custom/CustomInput";
import {  useSaveSettings } from "../../hooks/settings.hook";

const GeneralForm: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const methods = useForm();
  const { mutateAsync: saveSettings } = useSaveSettings();
 
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const formData = new FormData();
      formData.append("companyName", data.companyname);
      formData.append("country", data.country);
      formData.append("state", data.state);
      formData.append("city", data.city);
      formData.append("zipCode", data.zipcode);
      formData.append("phoneNumber", data.phonenumber);
      formData.append("email", data.email);
      if (selectedImage) {
        formData.append("icon", selectedImage);
      }
      const response = await saveSettings(formData);
      showSuccessMessage(getValue(response, "message"));
      methods.reset();
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };
  return (
    <div className="">
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <table className="w-full ">
            <tbody>
              <tr>
                <td className="py-3">
                  <InputTitle title="Logo" />
                </td>
                <td className="py-3">
                  <UploadImageAsFile
                    selectedImage={selectedImage}
                    setSelectedImage={setSelectedImage}
                  />
                </td>
              </tr>
              <tr>
                <td className="py-3">
                  <InputTitle title=" Company Name" />
                </td>
                <td className="py-3">
                  <CustomInput
                    type="text"
                    name="companyname"
                    placeHolder="Company Name"
                    defaultValue=""
                  />
                </td>
              </tr>
              <tr>
                <td className="py-3">
                  <InputTitle title=" Country" />
                </td>
                <td className="py-3">
                  <CustomInput
                    type="text"
                    name="country"
                    placeHolder="UAE"
                    defaultValue=""
                  />
                </td>
              </tr>
              <tr>
                <td className="py-3">
                  <InputTitle title="State" />
                </td>
                <td className="py-3 w">
                  <CustomInput
                    type="text"
                    name="state"
                    placeHolder="state"
                    defaultValue=""
                  />
                </td>
              </tr>
              <tr>
                <td className="py-3">
                  <InputTitle title="City" />
                </td>
                <td className="py-3">
                  <CustomInput
                    type="text"
                    name="city"
                    placeHolder="City"
                    defaultValue=""
                  />
                </td>
              </tr>
              <tr>
                <td className="py-3">
                  <InputTitle title="Street" />
                </td>
                <td className="py-3">
                  <CustomInput
                    type="text"
                    name="street"
                    placeHolder="Street"
                    defaultValue=""
                  />
                </td>
              </tr>
              <tr>
                <td className="py-3">
                  <InputTitle title="Zip Code" />
                </td>

                <td className="py-3">
                  <CustomInput
                    type="number"
                    name="zipcode"
                    placeHolder="zipcode"
                    defaultValue=""
                  />
                </td>
              </tr>
              <tr>
                <td className="py-3">
                  <InputTitle title="Phone Number" />
                </td>
                <td className="py-3">
                  <CustomInput
                    type="number"
                    name="phonenumber"
                    placeHolder="+977 98989898"
                    defaultValue=""
                  />
                </td>
              </tr>
              <tr>
                <td className="py-3">
                  <InputTitle title="Email" />
                </td>
                <td className="py-3">
                  <CustomInput
                    type="email"
                    name="email"
                    placeHolder="abc@gmail.com"
                    defaultValue=""
                  />
                </td>
              </tr>
            </tbody>
          </table>
          <div className="w-full flex">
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
  );
};

export default GeneralForm;
