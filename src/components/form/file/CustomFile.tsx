import React, { Dispatch, SetStateAction, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { FaPlus, FaTrash, FaFile } from "react-icons/fa";

interface Props {
  required?: boolean;
  selectedFiles: File[];
  setSelectedFiles: Dispatch<SetStateAction<File[]>>;
}

const MultipleFile: React.FC<Props> = ({
  selectedFiles,
  setSelectedFiles,
  required = false,
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const fileInputRefs = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    const files = event.target.files;
    if (files) {
      const newSelectedFiles = Array.from(files);
      setSelectedFiles((prevFiles) => [...prevFiles, ...newSelectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...selectedFiles];
    newFiles.splice(index, 1);
    setSelectedFiles(newFiles);
  };

  const triggerFileInput = () => {
    if (fileInputRefs.current) {
      fileInputRefs.current.click();
    }
  };

  const inputProps = register("files", {
    required: required && "File is required",
  });

  return (
    <div className="flex flex-col gap-2">
      <input
        type="file"
        id="file"
        className="hidden"
        {...inputProps}
        ref={fileInputRefs}
        onChange={(event) => {
          handleFileChange(event);
          inputProps.onChange(event);
        }}
        multiple // Allow multiple file selection
      />
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          className="flex justify-center items-center w-32 h-32 text-gray-500 bg-gray-100 rounded-lg border-2 border-dotted border-gray-300"
          onClick={(e) => {
            e.stopPropagation();
            triggerFileInput();
          }}
        >
          <FaPlus className="text-purple-600" size={30} />
        </button>
        <div className="flex justify-center gap-2">
          <button className="px-3 py-1 border rounded-lg text-gray-500 border-gray-300">
            PDF
          </button>
          <button className="px-3 py-1 border rounded-lg text-gray-500 border-gray-300">
            DOCX
          </button>
          <button className="px-3 py-1 border rounded-lg text-gray-500 border-gray-300">
            TXT
          </button>
          <button className="px-3 py-1 border rounded-lg text-gray-500 border-gray-300">
            &gt; 10 MB
          </button>
        </div>
      </div>

      {selectedFiles.length > 0 && (
        <ul className="list-disc mt-2">
          {selectedFiles.map((file, index) => (
            <li
              key={index}
              className="flex justify-between items-center p-2 border rounded mt-1"
            >
              <div className="flex items-center">
                <FaFile className="mr-2" />
                <span>{file.name}</span>
              </div>
              <button
                type="button"
                className="text-red-500"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent closing the popup
                  removeFile(index);
                }}
              >
                <FaTrash />
              </button>
            </li>
          ))}
        </ul>
      )}

      {errors.files && (
        <span className="text-red-500 text-sm">
          {errors.files.message?.toString()}
        </span>
      )}
    </div>
  );
};

export default MultipleFile;
