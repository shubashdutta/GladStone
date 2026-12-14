import { useState } from "react";
import CommonFilter from "@/components/filter/CommonFilter";
import Pagination from "@/components/pagination/CustomPagination";
import BaseTable, { type TableHeader } from "@/components/table/BaseTable";
import Heading from "@/components/table/Heading";
import { PERMISSION } from "@/config/permissions.config";
import { exportToCSV } from "@/utils/export";
import AddEmployeeCompanyModal from "./AddEmployeeCompanyModal";

interface EmployeeCompanyRow {
  _id: string;
  employee: string;
  company: string;
  department: string;
}

const rows: EmployeeCompanyRow[] = [
  {
    _id: "1",
    employee: "Alex Morgan",
    company: "Example Company A",
    department: "Operations",
  },
  {
    _id: "2",
    employee: "Taylor Reed",
    company: "Example Company B",
    department: "Finance",
  },
  {
    _id: "3",
    employee: "Jordan Lee",
    company: "Example Company A",
    department: "Support",
  },
  {
    _id: "4",
    employee: "Casey Bell",
    company: "Example Company C",
    department: "Operations",
  },
  {
    _id: "5",
    employee: "Riley Gray",
    company: "Example Company B",
    department: "Administration",
  },
  {
    _id: "6",
    employee: "Jamie Lane",
    company: "Example Company C",
    department: "Finance",
  },
  {
    _id: "7",
    employee: "Avery Parker",
    company: "Example Company A",
    department: "Support",
  },
  {
    _id: "8",
    employee: "Cameron Blake",
    company: "Example Company B",
    department: "Operations",
  },
  {
    _id: "9",
    employee: "Morgan Ellis",
    company: "Example Company C",
    department: "Administration",
  },
  {
    _id: "10",
    employee: "Quinn Bailey",
    company: "Example Company A",
    department: "Finance",
  },
  {
    _id: "11",
    employee: "Robin Hayes",
    company: "Example Company B",
    department: "Support",
  },
];

const pageSize = 5;
const headers: TableHeader[] = [
  { title: "EMPLOYEE" },
  { title: "COMPANY" },
  { title: "DEPARTMENT" },
];

interface EmployeeCompanyTableProps {
  data: EmployeeCompanyRow[];
  checkedBoxes: string[];
  page: number;
  handleChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const EmployeeCompanyTable = ({
  data,
  checkedBoxes,
  page,
  handleChange,
}: EmployeeCompanyTableProps) => (
  <>
    {data.length === 0 ? (
      <tr>
        <td colSpan={5} className="p-5 text-center text-sm text-gray-500">
          No employee companies found.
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
              aria-label={`Select ${row.employee}`}
              className="text-blue-600"
            />
          </td>
          <td className="p-5 text-sm">{(page - 1) * pageSize + index + 1}</td>
          <td className="p-5 text-sm">{row.employee}</td>
          <td className="p-5 text-sm">{row.company}</td>
          <td className="p-5 text-sm">{row.department}</td>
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
  const query = search.trim().toLowerCase();
  const filteredRows = rows.filter((row) =>
    [row.employee, row.company, row.department].some((value) =>
      value.toLowerCase().includes(query),
    ),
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
              filteredRows.map(({ employee, company, department }) => ({
                employee,
                company,
                department,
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
      <AddEmployeeCompanyModal
        visible={modalVisible}
        setVisible={setModalVisible}
        onClose={onClose}
        title="Add Employee Company"
      />
    </>
  );
};

export default EmloyeeCompany;
