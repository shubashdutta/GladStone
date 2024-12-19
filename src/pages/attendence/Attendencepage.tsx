import AttendanceActions from "../../components/attendence/AttendanceActions";
import AttendanceCalendar from "../../components/attendence/AttendanceCalendar";
import AttendenceTable from "../../components/attendence/AttendenceTable";
import WorkPlan from "../../components/attendence/WorkPlan";
import BasicTab from "../../components/custom/BasicTab";
import Heading from "../../components/table/Heading";

const EmployeeAttendance = () => {
  const Tabs = [
    {
      label: "Attendance Table",
      content: <AttendenceTable />,
    },
    { label: "Attendance Action", content: <AttendanceActions /> },
    { label: "Attendence Calendar", content: <AttendanceCalendar /> },
    { label: "Work Plan", content: <WorkPlan /> },
  ];

  return (
    <>
      <div className="px-8">
        <Heading heading={"Employee Attendance"} />
        <div className="py-1">
          <BasicTab tabs={Tabs} />
        </div>
      </div>
    </>
  );
};

export default EmployeeAttendance;
