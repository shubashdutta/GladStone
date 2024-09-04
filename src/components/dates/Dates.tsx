import StartDate from "../custom/datepicker/StartDate";
import EndDate from "../custom/datepicker/EndDate";

import { FormProvider, useForm } from "react-hook-form";
const Dates = () => {
  const methods = useForm();
  return (
    <>
      <FormProvider {...methods}>
        <form>
          <div className="flex gap-3">
            <StartDate style="bg-tableColor py-1" />
            <EndDate style="bg-tableColor py-1" />
          </div>
        </form>
      </FormProvider>
    </>
  );
};

export default Dates;
