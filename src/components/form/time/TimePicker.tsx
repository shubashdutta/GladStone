import { useEffect, forwardRef, useImperativeHandle } from "react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { CiCalendarDate } from "react-icons/ci";
import { Controller, useFormContext } from "react-hook-form";

interface Props {
  name: string;
  defaultValue?: Date;
}

interface DatePickerRef {
  focus: () => void;
}

const TimePicker = forwardRef<DatePickerRef, Props>(
  ({ name, defaultValue }, ref) => {
    const { control, setValue } = useFormContext();
    const defaultDateValue = defaultValue ? new Date(defaultValue) : null;

    useEffect(() => {
      if (defaultValue) {
        setValue(name, defaultValue);
      }
    }, [defaultValue, setValue, name]);

    useImperativeHandle(ref, () => ({
      focus: () => console.log(`${name} picker focused`),
    }));

    const handleTimeChange = (date: Date | null) => {
      setValue(name, date);
    };

    return (
      <div className="w-full flex flex-col gap-2">
        <div className="w-full flex border border-[#CACACA] items-center py-1 pr-2 gap-2 rounded-md">
          <div className="text-lg">
            <CiCalendarDate />
          </div>
          <Controller
            control={control}
            name={name}
            defaultValue={defaultDateValue}
            render={({ field: { onChange, value } }) => (
              <ReactDatePicker
                showTimeSelect
                timeFormat="h:mm aa"
                timeIntervals={15}
                timeCaption="Time"
                dateFormat="h:mm aa"
                onChange={(date: Date | null) => {
                  onChange(date);
                  handleTimeChange(date);
                }}
                selected={value ? new Date(value) : defaultDateValue}
                placeholderText={`Select ${name.replace("_", " ")}`}
                autoComplete="off"
                className="w-full text-sm text-gray-400"
                wrapperClassName="w-full border-none outline-none"
              />
            )}
          />
        </div>
      </div>
    );
  }
);

export default TimePicker;
