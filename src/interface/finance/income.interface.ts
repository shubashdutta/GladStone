export interface IRoot {
  success: boolean;
  incomes: IIncomes;
}

export interface IIncomes {
  results: IIncomesResult[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface IIncomesResult {
  _id: string;
  client: IIncomesClient;
  workStation: string;
  description: string;
  invoiceId: string;
  dueDate: string;
  amount: number;
  vatAmount: number;
  monthlyPayAmount: number;
  workingDays: number;
  numberOfDaysWorkedByEmployees: number;
  suppliedManPower: number;
  totalAmount: number;
  incomeMonth: string;
  status: string;
  isDeleted: boolean;
  __v: number;
  createdAt: string;
  updatedAt: string;
  invoiceLink?: string;
}

export interface IIncomesClient {
  name: string;
}
