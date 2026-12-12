import {
  deleteApi,
  get,
  getWithToken,
  post,
  postWithToken,
  put,
} from "../src/api/client";

export interface ExpenseCategory {
  _id: string;
  name: string;
  description?: string;
  isDeleted: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface GetExpenseCategoriesResponse {
  success: boolean;
  categories: ExpenseCategory[];
  message?: string;
}

export interface CreateExpenseCategoryPayload {
  name: string;
  description?: string;
}

export interface CreateExpenseCategoryResponse {
  success?: boolean;
  category?: ExpenseCategory;
  data?: ExpenseCategory;
  _id?: string;
  name?: string;
  description?: string;
  message?: string;
}

export const financeCategoryService = {
  getFinanceCategories: async (): Promise<GetExpenseCategoriesResponse> => {
    const res = await getWithToken({
      url: "finance/expense-category",
    });
    return res;
  },

  createFinanceCategory: async (
    payload: CreateExpenseCategoryPayload,
  ): Promise<CreateExpenseCategoryResponse> => {
    const res = await postWithToken({
      url: "finance/expense-category",
      body: payload,
    });
    return res;
  },
};
