import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

interface Props {
  defaultValue?: string;
  name: string;
  placeHolder: string;
  type: string;
  required?: boolean;
  onChange?: (value: string) => void; // New onChange prop
}

const CustomInputCheck: React.FC<Props> = ({
  defaultValue,
  name,
  placeHolder,
  type,
  required,
  onChange, // Destructure onChange
}) => {
  const {
    register,
    formState: { errors },
    setValue,
  } = useFormContext();

  useEffect(() => {
    if (defaultValue) {
      setValue(name, defaultValue);
    }
  }, [defaultValue, name, setValue]);

  const validationRules: {
    [key: string]: string | { value: RegExp; message: string };
  } = {};

  if (required) {
    validationRules.required = "This field is required";
  }

  if (type === "email") {
    validationRules.pattern = {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Invalid email address",
    };
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setValue(name, value); // Update react-hook-form value
    if (onChange) {
      onChange(value); // Call the optional onChange function
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full rounded-md">
      <input
        type={type}
        defaultValue={defaultValue}
        className="w-full outline-none py-2 px-4 rounded-md text-sm text-slate-500 border border-[#CACACA]"
        placeholder={placeHolder}
        {...register(name, validationRules)}
        onChange={handleChange} // Use the custom handler
      />
      {required && errors[name] && (
        <span className="text-red-500 text-sm">
          {errors[name]?.message?.toString()}
        </span>
      )}
    </div>
  );
};

export default CustomInputCheck;
