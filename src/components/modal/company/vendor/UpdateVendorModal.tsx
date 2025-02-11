import { IoCloseSharp } from "react-icons/io5";
import { useRef } from "react";
import { FieldValues, FormProvider, SubmitHandler } from "react-hook-form";
import { useClickOutside } from "../../../../hooks/useClickOutside";
import { getValue } from "../../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../../utils/toast";
import Transition from "../../../../lib/Transition";
import InputTitle from "../../../custom/InputTitle";
import CustomInput from "../../../form/custom/CustomInput";
import Button from "../../../custom/Custombutton";
import {
  useGetSingleVendorDetails,
  useUpdateVendorDetails,
} from "../../../../hooks/company/vendor.hook";

export interface Props {
  role: string;
  permission: string;
}

interface UpdateVendorModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
}

const UpdateVendorModal: React.FC<UpdateVendorModalProps> = ({
  visible,
  onClose,
  setVisible,
  title,
  id,
  methods,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: updateVendor } = useUpdateVendorDetails();

  const { data: details, isPending } = useGetSingleVendorDetails(id!);

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const formData = new FormData();
      formData.append("companyName", data.companyName);
      formData.append("companyEmail", data.companyEmail);
      formData.append("taxNumber", data.taxNumber);
      formData.append("companyPhoneNumber", data.companyPhoneNumber);
      formData.append("contactPersonName", data.contactPersonName);
      formData.append("contactPersonMobile", data.contactPersonMobile);
      formData.append("state", data.state);
      formData.append("city", data.city);
      formData.append("street", data.street);
      formData.append("area", data.area);
      const response = await updateVendor({ id: id, body: formData });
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
          className="bg-white border border-transparent overflow-auto max-w-xl w-full max-h-full rounded shadow-lg"
        >
          <div className="relative bg-white rounded-lg shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 items-start justify-between p-5 border-b rounded-t">
              <h3 className="text-xl font-semibold">{title}</h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center"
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
                      <InputTitle title="Company Name" />
                      <CustomInput
                        type="text"
                        name="companyName"
                        placeHolder="Company Name"
                        defaultValue={getValue(details, "companyName")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Company Email" />
                      <CustomInput
                        type="text"
                        name="companyEmail"
                        placeHolder="Company Email"
                        defaultValue={getValue(details, "companyEmail")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Tax Number" />
                      <CustomInput
                        type="text"
                        name="taxNumber"
                        placeHolder="Tax Number"
                        defaultValue={getValue(details, "taxNumber")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Company Phone Number" />
                      <CustomInput
                        type="text"
                        name="companyPhoneNumber"
                        placeHolder="Company Phone Number"
                        defaultValue={getValue(details, "companyPhoneNumber")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Contact Person Name" />
                      <CustomInput
                        type="text"
                        name="contactPersonName"
                        placeHolder="Contact Person Name"
                        defaultValue={getValue(details, "contactPersonName")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Contact Person Mobile" />
                      <CustomInput
                        type="text"
                        name="contactPersonMobile"
                        placeHolder="Contact Person Mobile"
                        defaultValue={getValue(details, "contactPersonMobile")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="State" />
                      <CustomInput
                        type="text"
                        name="state"
                        placeHolder="State"
                        defaultValue={getValue(details, "state")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="City" />
                      <CustomInput
                        type="text"
                        name="city"
                        placeHolder="City"
                        defaultValue={getValue(details, "city")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Street" />
                      <CustomInput
                        type="text"
                        name="street"
                        placeHolder="Street"
                        defaultValue={getValue(details, "street")}
                      />
                    </div>
                    <div className="w-full">
                      <InputTitle title="Area" />
                      <CustomInput
                        type="text"
                        name="area"
                        placeHolder="Area"
                        defaultValue={getValue(details, "area")}
                      />
                    </div>
                  </div>
                </div>
                <div className="items-center p-6 border-t border-gray-200 rounded-b">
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

export default UpdateVendorModal;
