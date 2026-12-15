import { useRef, useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { CgClose } from "react-icons/cg";
import { FiFileText, FiTrash2, FiUploadCloud } from "react-icons/fi";
import { useImportWpsPayroll } from "../../../hooks/payroll/monthlyPayroll.hook";
import { IWpsImportResponse } from "../../../interface/payroll/wps.interface";
import { showErrorMessage } from "../../../utils/toast";

interface WpsImportModalProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onSuccess?: (response: IWpsImportResponse) => void;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_EXTENSIONS = [".xlsx", ".csv"];
const ACCEPTED_MIME_TYPES = [
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/csv",
  "application/csv",
];

const isValidWpsFile = (file: File) => {
  const lowerName = file.name.toLowerCase();
  return (
    ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext)) ||
    ACCEPTED_MIME_TYPES.includes(file.type)
  );
};

const WpsImportModal: React.FC<WpsImportModalProps> = ({
  isOpen,
  setIsOpen,
  onSuccess,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [date, setDate] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);
  const [importResult, setImportResult] = useState<IWpsImportResponse | null>(
    null
  );

  const { mutateAsync: importWps, isPending } = useImportWpsPayroll();

  const resetState = () => {
    setSelectedFile(null);
    setDate("");
    setImportResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const close = () => {
    if (isPending) return;
    resetState();
    setIsOpen(false);
  };

  const handleFileSelect = (file?: File | null) => {
    if (!file) return;
    if (!isValidWpsFile(file)) {
      showErrorMessage("Please select a valid .xlsx or .csv file.");
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      showErrorMessage("File size must not exceed 5 MB.");
      return;
    }
    setSelectedFile(file);
    setImportResult(null);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelect(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      showErrorMessage("Please select a WPS salary file to upload.");
      return;
    }

    try {
      const response = await importWps({
        file: selectedFile,
        date: date || undefined,
      });
      onSuccess?.(response);
      resetState();
      setIsOpen(false);
    } catch {
      // Error toast is handled in useImportWpsPayroll onError
    }
  };

  const summary = importResult?.data ?? importResult;
  const linkedEmployees = summary?.linkedEmployees ?? [];
  const employeesToAdd = summary?.employeesToAdd ?? [];
  const reviewRows = summary?.reviewRows ?? summary?.rowsForReview ?? [];

  return (
    <>
      {isOpen && (
        <Dialog
          open={isOpen}
          as="div"
          className="relative z-50 focus:outline-none transition-all"
          onClose={close}
        >
          <div className="fixed inset-0 flex justify-center bg-black/40 backdrop-blur-sm w-full overflow-y-auto">
            <div className="flex justify-center items-center p-4 w-full min-h-full">
              <DialogPanel className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
                <DialogTitle className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <div>
                    <h2 className="font-semibold text-lg text-gray-900">
                      Import WPS Salary File
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Upload an .xlsx or .csv WPS salary file (max 5 MB)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={close}
                    disabled={isPending}
                    className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-50"
                  >
                    <CgClose className="text-xl" />
                  </button>
                </DialogTitle>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
                      isDragging
                        ? "border-primary bg-primary/5"
                        : "border-gray-300 hover:border-primary/60 bg-gray-50"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".xlsx,.csv"
                      className="hidden"
                      onChange={(e) =>
                        handleFileSelect(e.target.files?.[0] ?? null)
                      }
                    />
                    <FiUploadCloud className="mx-auto text-3xl text-primary mb-2" />
                    <p className="text-sm font-medium text-gray-700">
                      Click to browse or drag and drop your WPS file
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Supports .xlsx and .csv up to 5 MB
                    </p>
                  </div>

                  {selectedFile && (
                    <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-gray-50 border border-gray-200">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FiFileText className="text-primary text-lg shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">
                            {selectedFile.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {(selectedFile.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFile(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                          }
                        }}
                        disabled={isPending}
                        className="p-1.5 text-gray-400 hover:text-red-500 rounded-md"
                        title="Remove file"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Payroll Month Date (optional)
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-primary focus:outline-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Any day of the payroll month; only used when the file has
                      no To Date.
                    </p>
                  </div>

                  {summary && (
                    <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs space-y-3 max-h-64 overflow-y-auto">
                      <div className="font-semibold text-gray-800">
                        Import Summary
                      </div>
                      <div className="flex flex-wrap gap-4 text-gray-700">
                        <span>Linked: {linkedEmployees.length}</span>
                        <span>Employees to Add: {employeesToAdd.length}</span>
                        {reviewRows.length > 0 && (
                          <span>Saved for Review: {reviewRows.length}</span>
                        )}
                        {summary.importedCount !== undefined && (
                          <span>Imported: {summary.importedCount}</span>
                        )}
                        {summary.matchedCount !== undefined && (
                          <span>Matched: {summary.matchedCount}</span>
                        )}
                        {summary.unmatchedCount !== undefined && (
                          <span>Unmatched: {summary.unmatchedCount}</span>
                        )}
                      </div>

                      {employeesToAdd.length > 0 && (
                        <div>
                          <div className="font-medium text-amber-800 mb-1">
                            Unmatched Employees to Add ({employeesToAdd.length})
                          </div>
                          <div className="space-y-1">
                            {employeesToAdd.map((emp, idx) => (
                              <div
                                key={idx}
                                className="rounded bg-amber-50 border border-amber-200 px-2.5 py-1.5 text-amber-900"
                              >
                                <div className="font-medium">
                                  {emp.name || emp.employeeName || "Unknown"}
                                  {emp.molId || emp.employeeMol
                                    ? ` • MOL: ${emp.molId || emp.employeeMol}`
                                    : ""}
                                  {emp.routingCode || emp.agentRoutingCode
                                    ? ` • Routing: ${
                                        emp.routingCode || emp.agentRoutingCode
                                      }`
                                    : ""}
                                  {(emp.amount ?? emp.totalSalaryOfEmployee) !==
                                    undefined &&
                                    ` • Amount: ${
                                      emp.amount ?? emp.totalSalaryOfEmployee
                                    }`}
                                </div>
                                {emp.reason && (
                                  <div className="text-amber-700">
                                    Reason: {emp.reason}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {reviewRows.length > 0 && (
                        <div>
                          <div className="font-medium text-blue-800 mb-1">
                            Rows Saved for Review ({reviewRows.length})
                          </div>
                          <div className="space-y-1">
                            {reviewRows.map((row, idx) => (
                              <div
                                key={idx}
                                className="rounded bg-blue-50 border border-blue-200 px-2.5 py-1.5 text-blue-900"
                              >
                                <span className="font-medium">
                                  {row.employeeName || row.name || "Unknown"}
                                </span>
                                {row.molId || row.employeeMol
                                  ? ` • MOL: ${row.molId || row.employeeMol}`
                                  : ""}
                                {row.amount !== undefined
                                  ? ` • Amount: ${row.amount}`
                                  : ""}
                                {row.reason || row.remarks
                                  ? ` — ${row.reason || row.remarks}`
                                  : ""}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {summary.errors && summary.errors.length > 0 && (
                        <ul className="list-disc pl-4 text-red-600 space-y-0.5">
                          {summary.errors.map((err, idx) => (
                            <li key={idx}>
                              {err.row ? `Row ${err.row}: ` : ""}
                              {err.employeeName ? `${err.employeeName} - ` : ""}
                              {err.message}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  <div className="flex justify-end gap-3 pt-2 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={close}
                      disabled={isPending}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-50"
                    >
                      {summary ? "Close" : "Cancel"}
                    </button>
                    <button
                      type="submit"
                      disabled={!selectedFile || isPending}
                      className="px-4 py-2 text-sm font-medium text-white bg-primary hover:opacity-90 rounded-lg disabled:opacity-50"
                    >
                      {isPending ? "Uploading..." : "Upload & Import"}
                    </button>
                  </div>
                </form>
              </DialogPanel>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
};

export default WpsImportModal;
