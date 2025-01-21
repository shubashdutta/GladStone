export interface ILeaveEmployeeRoot {
  success: boolean;
  response: ILeaveEmployeeResponse;
}

export interface ILeaveEmployeeResponse {
  results: ILeaveEmployeeResult[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface ILeaveEmployeeResult {
  _id: string;
  employeeDetails: ILeaveEmployeeEmployeeDetails;
  leaveDetails: ILeaveEmployeeLeaveDetail[];
}

export interface ILeaveEmployeeEmployeeDetails {
  _id: string;
  name: string;
  email: string;
  client: ILeaveEmployeeClient;
  workStation: ILeaveEmployeeWorkStation;
  joiningDate?: string;
  createdAt: string;
}

export interface ILeaveEmployeeClient {
  _id: string;
  clientName: string;
}

export interface ILeaveEmployeeWorkStation {
  _id: string;
  name: string;
}

export interface ILeaveEmployeeLeaveDetail {
  leaveType: string;
  leaveAvailable: number;
  leaveUsed: number;
  leaveRemaining: number;
}
