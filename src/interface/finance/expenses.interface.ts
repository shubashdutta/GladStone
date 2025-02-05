export interface IExpensesRoot {
  success: boolean;
  expenses: IExpensesData;
}

export interface IExpensesData {
  results: IExpensesResult[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface IExpensesResult {
  _id: string;
  expenseDate: string;
  currency: string;
  items: IExpensesItem[];
  totalAmount: number;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface IExpensesItem {
  category: string;
  description: string;
  amount: number;
  _id: string;
}
