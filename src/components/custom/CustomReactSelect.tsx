import React, { useEffect, useMemo } from "react";
import Select, {
  StylesConfig,
  Props as SelectProps,
  GroupBase,
  SingleValue,
} from "react-select";
import { useController, useFormContext } from "react-hook-form";

export interface Option {
  value: string;
  label: string;
}

interface CustomReactSelectProps
  extends Omit<
    SelectProps<Option, false, GroupBase<Option>>,
    "onChange" | "value" | "defaultValue"
  > {
  defaultValue?: string;
  name: string;
  placeholder: string;
  options?: Option[];
  required?: boolean;
  onChange?: (val: string) => void;
  className?: string;
  classNamePrefix?: string;
  menuPortalTarget?: HTMLElement | null;
  styles?: StylesConfig<Option, false, GroupBase<Option>>;
}

const CustomReactSelect = React.forwardRef<
  React.ElementRef<typeof Select<Option, false, GroupBase<Option>>>,
  CustomReactSelectProps
>(
  (
    {
      defaultValue,
      name,
      placeholder,
      options = [],
      required,
      onChange,
      className = "react-select-container",
      classNamePrefix = "react-select",
      menuPortalTarget = document.body,
      styles,
      ...props
    },
    ref
  ) => {
    const {
      control,
      setValue,
      formState: { errors },
    } = useFormContext();

    const {
      field: { onChange: onFieldChange, onBlur, value },
    } = useController({
      name,
      control,
      rules: {
        required: required ? "This field is required" : false,
      },
    });

    const selectedOption = useMemo(() => {
      if (!value) return null;
      return options.find((option) => option.value === value) || null;
    }, [value, options]);

    const defaultOption = useMemo(() => {
      if (!defaultValue) return null;
      return options.find((option) => option.value === defaultValue) || null;
    }, [defaultValue, options]);

    useEffect(() => {
      if (defaultValue) {
        setValue(name, defaultValue);
      }
    }, [defaultValue, name, setValue]);

    const handleSelectChange = (selected: SingleValue<Option>) => {
      const val = selected ? selected.value : "";
      onFieldChange(val);
      if (onChange) onChange(val);
    };

    const handleMenuOpen = () => {
      // Prevent any potential event propagation issues
      document.addEventListener("mousedown", (e) => e.stopPropagation(), {
        once: true,
      });
    };

    const defaultStyles: StylesConfig<Option, false, GroupBase<Option>> = {
      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
      control: (provided) => ({
        ...provided,
        pointerEvents: "auto",
      }),
      ...styles,
    };

    return (
      <div className="w-full flex flex-col gap-2">
        <div className="flex flex-col h-fit">
          <Select<Option, false, GroupBase<Option>>
            ref={ref}
            value={selectedOption}
            defaultValue={defaultOption}
            onChange={handleSelectChange}
            onBlur={onBlur}
            options={options}
            placeholder={placeholder}
            className={className}
            classNamePrefix={classNamePrefix}
            isClearable
            menuPortalTarget={menuPortalTarget}
            styles={defaultStyles}
            onMenuOpen={handleMenuOpen}
            {...props}
          />
        </div>
        {errors[name] && (
          <span className="text-red-500 text-sm">
            {errors[name]?.message?.toString()}
          </span>
        )}
      </div>
    );
  }
);

CustomReactSelect.displayName = "CustomReactSelect";

export default CustomReactSelect;
