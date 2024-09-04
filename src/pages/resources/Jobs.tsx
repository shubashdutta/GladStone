import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { useForm } from "react-hook-form";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";

import JobTable from "../../components/table/dashboard/JobsTable";
import { useDeleteJob, useGetAllJobs } from "../../hooks/jobs.hook";
import AddJobModal from "../../components/modal/resource/jobs/AddJobModal";
import UpdateJobModal from "../../components/modal/resource/jobs/UpdateJobModal";
import PATH from "../../constants/path";
import { useNavigate } from "react-router-dom";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";

const Jobs = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [jobData, setJobData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { mutateAsync: deleteJob, isPending: isDeleting } = useDeleteJob();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "IMAGE" },
    { title: "JOB TITLE" },
    { title: "DEPARTMENT" },
  ];
  const navigate = useNavigate();
  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const { data: allJobsData, isLoading: jobLoading } = useGetAllJobs({
    limit: 10,
    page: currentPage,
    refetchData,
  });

  const fetchSearchedEmployees = async () => {
    const response = await get({
      url: `api/v1/job/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setJobData(getValue(response, "jobs"));
  };

  useEffect(() => {
    if (!jobLoading && allJobsData) {
      setJobData(getValue(allJobsData, "jobs"));
    }
  }, [allJobsData, jobLoading]);

  useEffect(() => {
    const debounceSearchUser = debounceApi(
      () => setSearchQuery(searchValue),
      1000
    );
    debounceSearchUser();

    return () => {
      debounceSearchUser.cancel();
    };
  }, [searchValue]);

  useEffect(() => {
    if (searchQuery) {
      fetchSearchedEmployees();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const onExport = async () => {
    const data = await get({ url: `api/v1/job` });
    exportToCSV(getValue(data, "jobs.results"), "Jobs Data");
  };

  const onCloseClick = () => {
    setVisible(false);
    setModalVisible(false);
    setUpdateModal(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setId(id);
  };
  const onAddBtnClick = () => {
    setModalVisible(true);
  };
  const onEditClick = (id: string) => {
    setId(id);
    setUpdateModal(true);
  };
  const onViewClick = (id: string) => {
    navigate(`${PATH.jobdetails}/${id}`);
  };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const onClientDelete = async () => {
    try {
      const response = await deleteJob({
        id: id,
      });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
    } catch (error) {
      showErrorMessage(getValue(error, "message"));
    }
  };

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };

  return (
    <>
      <div className="px-8">
        <Heading heading={"Jobs"} />
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Job"
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_JOB, PERMISSION.CREATE_JOB]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(jobData, "results", [])}
          tableData={
            <JobTable
              data={getValue(jobData, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={onViewClick}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={jobData && getValue(jobData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Client"
      />
      <AddJobModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Jobs"}
        id={id}
      />
      <UpdateJobModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Jobs"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default Jobs;
