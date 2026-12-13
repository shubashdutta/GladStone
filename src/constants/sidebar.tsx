import { AiOutlineCreditCard } from "react-icons/ai";
import { BiClipboard } from "react-icons/bi";
// import {
//   BsCashStack,
//   BsClipboard2Check,
//   BsFillPeopleFill,
// } from "react-icons/bs";

import { BsCashStack } from "react-icons/bs";
import { FaUsers } from "react-icons/fa";
import { FaUserCheck } from "react-icons/fa";

import { MdSpaceDashboard } from "react-icons/md";
// import { MdOutlineReport } from "react-icons/md";
import { FaRegCalendarXmark } from "react-icons/fa6";
import { FaDollarSign } from "react-icons/fa6";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";

import PATH from "./path";
import { LiaUserTagSolid } from "react-icons/lia";
import { CiSettings } from "react-icons/ci";
import { PERMISSION } from "../config/permissions.config";

// import { CiSettings } from "react-icons/ci";

export const SIDE_BAR_ITEMS = [
  {
    title: "Dashboard",
    icon: <MdSpaceDashboard className="text-2xl text-[#dde5f6]" />,
    link: PATH.dashboard,
    permissions: [PERMISSION.VIEW_ANALYTICS],
  },
  {
    title: "Resources",
    link: PATH.dashboardtables,
    children: [
      {
        title: "Department",
        link: PATH.department,
        permissions: [PERMISSION.MANAGE_DEPARTMENT, PERMISSION.VIEW_DEPARTMENT],
      },
      {
        title: "Job List",
        link: PATH.joblist,
        permissions: [PERMISSION.MANAGE_JOB, PERMISSION.VIEW_JOB],
      },
      {
        title: "Tawjeeh",
        link: PATH.tawjeeh,
        permissions: [PERMISSION.MANAGE_TAWJEEH, PERMISSION.VIEW_TAWJEEH],
      },
    ],
    icon: <HiOutlineBuildingOffice2 className="text-2xl text-[#dde5f6]" />,
    permissions: [
      PERMISSION.MANAGE_DEPARTMENT,
      PERMISSION.VIEW_DEPARTMENT,
      PERMISSION.MANAGE_JOB,
      PERMISSION.VIEW_JOB,
      PERMISSION.MANAGE_TAWJEEH,
      PERMISSION.VIEW_TAWJEEH,
    ],
  },

  {
    title: "Shift / Overtime",
    icon: <FaUsers className="text-2xl text-[#dde5f6]" />,
    link: PATH.shift,
    permissions: [PERMISSION.MANAGE_SHIFT, PERMISSION.VIEW_SHIFT],
    children: [
      {
        title: "Shift",
        link: PATH.shift,
        permissions: [PERMISSION.MANAGE_SHIFT, PERMISSION.MANAGE_SHIFT],
      },
      {
        title: "Overtime",
        link: PATH.overtime,
        permissions: [PERMISSION.MANAGE_SHIFT, PERMISSION.MANAGE_SHIFT],
      },
      {
        title: "Fine",
        link: PATH.fine,
        permissions: [PERMISSION.MANAGE_SHIFT, PERMISSION.MANAGE_SHIFT],
      },
    ],
  },
  {
    title: "Company",
    link: PATH.dashboardtables,
    children: [
      {
        title: "Company",
        link: PATH.company,
        permissions: [PERMISSION.MANAGE_COMPANY, PERMISSION.VIEW_COMPANY],
      },
      {
        title: "Client",
        link: PATH.client,
        permissions: [PERMISSION.MANAGE_CLIENT, PERMISSION.VIEW_CLIENT],
      },
      {
        title: "Vendor",
        link: PATH.vendor,
        permissions: [PERMISSION.MANAGE_VENDOR, PERMISSION.VIEW_VENDOR],
      },
      {
        title: "Workstation",
        link: PATH.workstation,
        permissions: [
          PERMISSION.MANAGE_WORK_STATION,
          PERMISSION.VIEW_WORK_STATION,
        ],
      },
    ],
    icon: <HiOutlineBuildingOffice2 className="text-2xl text-[#dde5f6]" />,
    permissions: [
      PERMISSION.MANAGE_COMPANY,
      PERMISSION.VIEW_COMPANY,
      PERMISSION.MANAGE_CLIENT,
      PERMISSION.VIEW_CLIENT,
      PERMISSION.MANAGE_VENDOR,
      PERMISSION.VIEW_VENDOR,
      PERMISSION.MANAGE_WORK_STATION,
      PERMISSION.VIEW_WORK_STATION,
    ],
  },

  {
    title: "Branches",
    icon: <HiOutlineBuildingOffice2 className="text-2xl text-[#dde5f6]" />,
    link: "/branch",
    children: [
      {
        title: "Branch",
        link: "/branches",
      },
    ],
  },
  {
    title: "Employees",
    icon: <FaUsers className="text-2xl text-[#dde5f6]" />,
    link: PATH.employees,
    permissions: [PERMISSION.MANAGE_EMPLOYEE, PERMISSION.VIEW_EMPLOYEE],

    children: [
      {
        title: "General Employee",
        link: PATH.employees,
        permissions: [PERMISSION.MANAGE_SHIFT, PERMISSION.MANAGE_SHIFT],
      },
      {
        title: "Supervisor",
        link: PATH.supervisor,
        permissions: [PERMISSION.MANAGE_SHIFT, PERMISSION.MANAGE_SHIFT],
      },
      {
        title: "Manager",
        link: PATH.staff,
        permissions: [PERMISSION.MANAGE_SHIFT, PERMISSION.MANAGE_SHIFT],
      },
    ],
  },
  {
    title: "Attendence",
    icon: <FaUserCheck className="text-2xl text-[#dde5f6]" />,
    link: PATH.attendence,
    permissions: [PERMISSION.MANAGE_ATTENDANCE, PERMISSION.VIEW_ATTENDANCE],
  },

  {
    title: "Roles",
    icon: <LiaUserTagSolid className="text-2xl text-[#dde5f6]" />,
    link: PATH.role,
    permissions: [PERMISSION.MANAGE_ROLE, PERMISSION.VIEW_ROLE],
  },
  // {
  //   title: "Staff / Supervisor",
  //   icon: <BsFillPeopleFill className="text-2xl text-[#dde5f6]" />,
  //   link: PATH.staff,
  //   permissions: [PERMISSION.MANAGE_STAFF, PERMISSION.VIEW_STAFF],
  // },
  {
    title: "Tasks",
    icon: <BiClipboard className="text-2xl text-[#dde5f6] " />,
    link: PATH.tasks,
    permissions: [PERMISSION.MANAGE_TASK, PERMISSION.VIEW_TASK],
  },
  {
    title: "Finance",
    icon: <FaDollarSign className="text-2xl text-[#dde5f6]" />,
    children: [
      {
        title: "Income",
        link: PATH.income,
        permissions: [PERMISSION.MANAGE_FINANCE, PERMISSION.VIEW_FINANCE],
      },
      {
        title: "Category",
        link: PATH.category,
        permissions: [PERMISSION.MANAGE_FINANCE, PERMISSION.VIEW_FINANCE],
      },
      {
        title: "Expenses",
        link: PATH.expenses,
        permissions: [PERMISSION.MANAGE_FINANCE, PERMISSION.VIEW_FINANCE],
      },
      {
        title: "Profit & Loss",
        link: PATH.profitloss,
        permissions: [PERMISSION.MANAGE_FINANCE, PERMISSION.VIEW_FINANCE],
      },
      {
        title: "VAT",
        link: PATH.vat,
        permissions: [PERMISSION.MANAGE_FINANCE, PERMISSION.VIEW_FINANCE],
      },
    ],
    link: PATH.expenses,
    permissions: [PERMISSION.MANAGE_FINANCE, PERMISSION.VIEW_FINANCE],
  },

  {
    title: "Payroll",
    icon: <BsCashStack className="text-2xl text-[#dde5f6]" />,
    children: [
      {
        title: "Payroll Management",
        link: PATH.payroll,
        permissions: [PERMISSION.MANAGE_PAYROLL, PERMISSION.VIEW_PAYROLL],
      },

      // {
      //   title: "Manual Salary",
      //   link: PATH.manualSalary,
      //   permissions: [PERMISSION.MANAGE_PAYROLL, PERMISSION.VIEW_PAYROLL],
      // },
      {
        title: "Advance Salary Request",
        link: PATH.advanceSalaryRequest,
        permissions: [PERMISSION.MANAGE_PAYROLL, PERMISSION.VIEW_PAYROLL],
      },
      {
        title: "Approved Rejected Salary Request",
        link: PATH.approvedRejectedSalaryRequest,
        permissions: [PERMISSION.MANAGE_PAYROLL, PERMISSION.VIEW_PAYROLL],
      },
      {
        title: "Settlement",
        link: PATH.settlement,
        permissions: [PERMISSION.MANAGE_PAYROLL, PERMISSION.VIEW_PAYROLL],
      },
      {
        title: "Payroll Report",
        link: PATH.payrollStats,
        permissions: [PERMISSION.MANAGE_PAYROLL, PERMISSION.VIEW_PAYROLL],
      },
    ],
    link: PATH.payroll,
    permissions: [PERMISSION.MANAGE_PAYROLL, PERMISSION.VIEW_PAYROLL],
  },
  {
    title: "Legal Process",
    icon: <AiOutlineCreditCard className="text-2xl text-[#dde5f6]" />,
    children: [
      {
        title: "Visa",
        link: `${PATH.visa}`,
        permissions: [
          PERMISSION.MANAGE_LEGAL_PROCESS,
          PERMISSION.VIEW_LEGAL_PROCESS,
        ],
      },
      {
        title: "Work Permit",
        link: `${PATH.workPermit}`,
        permissions: [
          PERMISSION.MANAGE_LEGAL_PROCESS,
          PERMISSION.VIEW_LEGAL_PROCESS,
        ],
      },
      {
        title: "Medical Approval",
        link: `${PATH.medicalApproval}`,
        permissions: [
          PERMISSION.MANAGE_LEGAL_PROCESS,
          PERMISSION.VIEW_LEGAL_PROCESS,
        ],
      },
      {
        title: "Medical Insurance",
        link: `${PATH.medicalInsurance}`,
        permissions: [
          PERMISSION.MANAGE_LEGAL_PROCESS,
          PERMISSION.VIEW_LEGAL_PROCESS,
        ],
      },
    ],
    link: PATH.legalprocess,
    permissions: [
      PERMISSION.MANAGE_LEGAL_PROCESS,
      PERMISSION.VIEW_LEGAL_PROCESS,
    ],
  },
  {
    title: "Leave",
    icon: <FaRegCalendarXmark className="text-2xl text-[#dde5f6]" />,
    link: PATH.leaveRequest,
    permissions: [PERMISSION.MANAGE_LEAVE, PERMISSION.VIEW_LEAVE],
  },
  // {
  //   title: "Reports",
  //   icon: <MdOutlineReport className="text-2xl text-[#dde5f6]" />,
  //   link: PATH.reports,
  // },

  // {
  //   title: "Account Settings",
  //   icon: <CiSettings className="text-2xl text-[#dde5f6]" />,
  //   link: PATH.accountSettings,
  //   permissions: [PERMISSION.MANAGE_SETTING, PERMISSION.VIEW_SETTING],
  // },

  {
    title: "Setting",
    icon: <CiSettings className="text-2xl text-[#dde5f6]" />,
    link: PATH.settings,
    permissions: [PERMISSION.MANAGE_SETTING, PERMISSION.VIEW_SETTING],
  },

  // {
  //   title: "Other",
  //   icon: <BsClipboard2Check className="text-2xl text-[#dde5f6]" />,
  //   link: PATH.others,
  // },
];
