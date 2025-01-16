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
import AddTaskModal from "../../components/modal/task/AddTaskModal";
import { useDeleteTask, useGetAllTasks } from "../../hooks/task.hook";
import TaskTable from "../../components/table/task/TasksTable";
import UpdateTaskModal from "../../components/modal/task/UpdateTaskModal";
import PATH from "../../constants/path";
import { useNavigate } from "react-router-dom";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";
import StatusChangeModal from "../../components/modal/task/StatusChangeModal";

const Tasks = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [taskData, setTaskData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);
  const [updateStatus, setUpdateStatus] = useState(false);

  const { data: allTasksData, isLoading: taskLoading } = useGetAllTasks({
    limit: 10,
    page: currentPage,
    refetchData,
  });

  const fetchSearchedStaffs = async () => {
    const response = await get({
      url: `api/v1/task/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setTaskData(getValue(response, "tasks"));
  };

  useEffect(() => {
    if (!taskLoading && allTasksData) {
      setTaskData(getValue(allTasksData, "tasks"));
    }
  }, [allTasksData, taskLoading]);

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
      fetchSearchedStaffs();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const navigate = useNavigate();
  const { mutateAsync: deleteJob, isPending: isDeleting } = useDeleteTask();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "TITLE" },
    { title: "ASSIGNED TO" },
    { title: "DUE DATE" },
    { title: "STATUS" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/task` });
    exportToCSV(getValue(data, "tasks.results"), "Tasks Data");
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
    navigate(`${PATH.tasksDetails}/${id}`);
  };
  const onStatusChange = (id: string) => {
    setId(id);
    setUpdateStatus(true);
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
        <Heading heading={"Tasks"} />
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Task"
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_TASK, PERMISSION.CREATE_TASK]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(taskData, "results", [])}
          tableData={
            <TaskTable
              data={getValue(taskData, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={onViewClick}
              onStatusClick={onStatusChange}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={taskData && getValue(taskData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Task"
      />
      <AddTaskModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Tasks"}
        id={id}
      />
      <UpdateTaskModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Tasks"}
        id={id}
        methods={methods}
      />
      <StatusChangeModal
        visible={updateStatus}
        onClose={onCloseClick}
        setVisible={setUpdateStatus}
        title={"Change Status"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default Tasks;
