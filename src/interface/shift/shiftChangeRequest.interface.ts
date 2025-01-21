export interface IShiftChangeRequestsRoot {
  success: boolean;
  shiftChangeRequests: IShiftChangeRequests;
}

export interface IShiftChangeRequests {
  totalPages: number;
  totalCount: number;
  currentPage: number;
  results: IShiftChangeRequestsResult[];
}

export interface IShiftChangeRequestsResult {
  _id: string;
  employee: IShiftChangeRequestsEmployee;
  shift: Shift;
  status: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface IShiftChangeRequestsEmployee {
  _id: string;
  name: string;
  email: string;
}

export interface Shift {
  _id: string;
  name: string;
  startTime: string;
  endTime: string;
}
