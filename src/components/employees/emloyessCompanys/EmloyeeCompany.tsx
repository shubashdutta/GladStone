import { useState } from "react";
import CommonFilter from "@/components/filter/CommonFilter";
import Pagination from "@/components/pagination/CustomPagination";
import BaseTable, { type TableHeader } from "@/components/table/BaseTable";
import Heading from "@/components/table/Heading";
import { PERMISSION } from "@/config/permissions.config";
import { exportToCSV } from "@/utils/export";
import { useGetAllCompany } from "@/hooks/company.hook";
import type { ICompaniesResult } from "@/interface/company/company.interface";
import AddCompanyModal from "@/components/modal/company/companyList/AddCompanyModal";

const pageSize = 5;
const headers: TableHeader[] = [
  { title: "COMPANY NAME" },
  { title: "TYPE" },
  { title: "ADDRESS" },
  { title: "TAX NUMBER" },
  { title: "CONTACT" },
];

interface EmployeeCompanyTableProps {
  data: ICompaniesResult[];
  checkedBoxes: string[];
  page: number;
  isLoading: boolean;
  isError: boolean;
  handleChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const EmployeeCompanyTable = ({
  data,
  checkedBoxes,
  page,
  isLoading,
  isError,
  handleChange,
}: EmployeeCompanyTableProps) => (
  <>
    {isLoading ? (
      <tr>
        <td colSpan={7} className="p-5 text-center text-sm text-gray-500">
          Loading companies...
        </td>
      </tr>
    ) : isError ? (
      <tr>
        <td colSpan={7} className="p-5 text-center text-sm text-red-500">
          Failed to load companies.
        </td>
      </tr>
    ) : data.length === 0 ? (
      <tr>
        <td colSpan={7} className="p-5 text-center text-sm text-gray-500">
          No companies found.
        </td>
      </tr>
    ) : (
      data.map((row, index) => (
        <tr key={row._id} className="bg-[#F7F9FD] odd:bg-white">
          <td className="p-5 text-center">
            <input
              type="checkbox"
              id={row._id}
              checked={checkedBoxes.includes(row._id)}
              onChange={handleChange}
              aria-label={`Select ${row.companyName}`}
              className="text-blue-600"
            />
          </td>
          <td className="p-5 text-sm">{(page - 1) * pageSize + index + 1}</td>
          <td className="p-5 text-sm">{row.companyName}</td>
          <td className="p-5 text-sm">{row.type || "-"}</td>
          <td className="p-5 text-sm">
            {[row.area, row.state].filter(Boolean).join(", ") || "-"}
          </td>
          <td className="p-5 text-sm">{row.taxNumber || "-"}</td>
          <td className="p-5 text-sm">{row.companyPhoneNumber || "-"}</td>
        </tr>
      ))
    )}
  </>
);

const EmloyeeCompany = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);
  const { data: companyResponse, isLoading, isError } = useGetAllCompany({
    page: 1,
    limit: 100,
  });
  const rows: ICompaniesResult[] = companyResponse?.companies?.results ?? [];
  const query = search.trim().toLowerCase();
  const filteredRows = rows.filter((row) =>
    [
      row.companyName,
      row.type ?? "",
      row.area,
      row.state,
      row.taxNumber,
      row.companyPhoneNumber,
    ].some((value) => value.toLowerCase().includes(query)),
  );
  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const pageRows = filteredRows.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const clearSelection = () => {
    setCheckedBoxes([]);
    setMasterChecked(false);
  };

  const onClose = () => setModalVisible(false);

  return (
    <>
      <div className="px-8">
        <Heading heading="Employee Company" />
        <CommonFilter
          showSearch
          searchPlaceHolder="Search ..."
          searchValue={search}
          preventSearchSubmit
          onSearchChange={(value) => {
            setSearch(value);
            setCurrentPage(1);
            clearSelection();
          }}
          showWorkstation={false}
          loadFilterOptions={false}
          showExportButton
          onExportButton={() =>
            exportToCSV(
              filteredRows.map((row) => ({
                companyName: row.companyName,
                type: row.type ?? "",
                address: [row.area, row.state].filter(Boolean).join(", "),
                taxNumber: row.taxNumber,
                companyPhoneNumber: row.companyPhoneNumber,
              })),
              "Employee Company",
            )
          }
          showButton
          buttonName="Add Employee Company"
          onAddBtnClick={() => setModalVisible(true)}
          permissions={[
            PERMISSION.MANAGE_SHIFT,
            PERMISSION.MANAGE_EMPLOYEE,
            PERMISSION.CREATE_EMPLOYEE,
          ]}
        />
        <BaseTable
          showCheckBox
          showOrder
          showAction={false}
          tableHeaders={headers}
          checkedBoxes={checkedBoxes}
          setCheckedBoxes={setCheckedBoxes}
          masterChecked={masterChecked}
          setMasterChecked={(checked: boolean) =>
            setMasterChecked(pageRows.length > 0 && checked)
          }
          tableCheckedData={pageRows}
          tableData={
            <EmployeeCompanyTable
              data={pageRows}
              checkedBoxes={checkedBoxes}
              page={currentPage}
              isLoading={isLoading}
              isError={isError}
            />
          }
        />
        <Pagination
          total={pageCount}
          currentPage={currentPage}
          handlePageChange={({ selected }) => {
            setCurrentPage(selected + 1);
            clearSelection();
          }}
        />
      </div>
      <AddCompanyModal
        visible={modalVisible}
        setVisible={setModalVisible}
        onClose={onClose}
        title="Add Employee Company"
      />
    </>
  );
};

export default EmloyeeCompany;
