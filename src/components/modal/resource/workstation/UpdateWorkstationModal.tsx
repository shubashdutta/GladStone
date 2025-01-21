import { IoCloseSharp } from "react-icons/io5";
import { useRef } from "react";

import { FieldValues, FormProvider, SubmitHandler } from "react-hook-form";
import { useClickOutside } from "../../../../hooks/useClickOutside";
import { showErrorMessage, showSuccessMessage } from "../../../../utils/toast";
import { getValue } from "../../../../utils/object";
import Transition from "../../../../lib/Transition";
import InputTitle from "../../../custom/InputTitle";
import CustomInput from "../../../form/custom/CustomInput";
import Button from "../../../custom/Custombutton";
import {
  useGetSingleWorkstationDetails,
  useUpdateWorkstationDetails,
} from "../../../../hooks/workstation.hook";
import CustomSelect from "../../../form/custom/CustomSelect";

export interface Props {
  role: string;
  permission: string;
}

interface UpdateWorkstationModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
  allClientsData: any;
}

const UpdateWorkstationModal: React.FC<UpdateWorkstationModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
  id,
  methods,
  allClientsData,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);

  const clientOptions = (allClientsData?.clients?.results || []).map(
    (client: any) => ({
      label: client.clientName,
      value: client._id,
    })
  );
  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: updateClient } = useUpdateWorkstationDetails();
  const { data: details } = useGetSingleWorkstationDetails(id);

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        name: data.name,
        client: data.client,
        location: data.location,
        latitude: data.latitude,
        longitude: data.longitude,
        validRadius: data.validRadius,
      };
      const response = await updateClient({ body: resData, id: id });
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
                    <div className="flex flex-col gap-5">
                      <div className="flex flex-row gap-5 w-full">
                        <div className="w-1/2">
                          <InputTitle title="Client" />
                          <CustomSelect
                            options={clientOptions || []}
                            name="client"
                            placeHolder={"Select Client"}
                            defaultValue={getValue(details, "client")}
                          />
                        </div>
                        <div className="w-1/2">
                          <InputTitle title="Workstation Name" />
                          <CustomInput
                            type="text"
                            name="name"
                            defaultValue={getValue(details, "name")}
                            placeHolder="Location"
                          />
                        </div>
                      </div>

                      <div className="flex flex-row gap-5 w-full">
                        <div className="w-1/2">
                          <InputTitle title="Location URL" />
                          <CustomInput
                            type="text"
                            name="location"
                            placeHolder="Location Url"
                            defaultValue={getValue(details, "location")}
                          />
                        </div>
                        <div className="w-1/2">
                          <InputTitle title="latitude" />
                          <CustomInput
                            type="string"
                            name="latitude"
                            placeHolder="latitude"
                            defaultValue={getValue(details, "latitude")}
                          />
                        </div>
                      </div>

                      <div className="flex flex-row gap-5 w-full">
                        <div className="w-1/2">
                          <InputTitle title="longitude" />
                          <CustomInput
                            type="string"
                            name="longitude"
                            placeHolder="longitude"
                            defaultValue={getValue(details, "longitude")}
                          />
                        </div>
                        <div className="w-1/2">
                          <InputTitle title="Valid Radius" />
                          <CustomInput
                            type="string"
                            name="validRadius"
                            placeHolder="Valid Radius"
                            defaultValue={getValue(details, "validRadius")}
                          />
                        </div>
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

export default UpdateWorkstationModal;
