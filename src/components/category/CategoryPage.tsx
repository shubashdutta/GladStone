import React, { useState } from "react";
import {
  useAddExpensesCategory,
  useDeleteExpensesCategory,
  useGetAllExpensesCategory,
  useUpdateExpensesCategoryDetails,
} from "@/hooks/finance/expenses.hook";

export interface ExpenseCategoryItem {
  _id: string;
  name: string;
  description?: string;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const CategoryPage: React.FC = () => {
  const {
    data: expensesResponse,
    isLoading,
    isError,
    error,
  } = useGetAllExpensesCategory({
    page: 1,
    limit: 10,
  });

  const { mutateAsync: addCategory, isPending: isCreating } =
    useAddExpensesCategory();

  const { mutateAsync: UpdateFincaeCategory, isPending: isUpdating } =
    useUpdateExpensesCategoryDetails();

  const { mutateAsync: DeleteCategory, isPending: isDeleting } =
    useDeleteExpensesCategory();

  const isSubmitting = isCreating || isUpdating;

  const candidate = Array.isArray(expensesResponse)
    ? expensesResponse
    : expensesResponse?.categories ||
      expensesResponse?.expenses ||
      expensesResponse?.data?.categories ||
      expensesResponse?.data?.expenses ||
      expensesResponse?.data ||
      [];

  const rawList: ExpenseCategoryItem[] = Array.isArray(candidate)
    ? candidate
    : [];

  const categories = rawList.filter((item) => !item?.isDeleted);

  // Form & edit state (loads clicked category into the left-side form)
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(
    null,
  );
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [searchQuery, setSearchQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error" | "";
    text: string;
  }>({ type: "", text: "" });

  // Delete confirmation state
  const [deletingCategory, setDeletingCategory] =
    useState<ExpenseCategoryItem | null>(null);

  const resetForm = () => {
    setEditingCategoryId(null);
    setFormData({ name: "", description: "" });
  };

  const handleSelectEdit = (category: ExpenseCategoryItem) => {
    setEditingCategoryId(category._id);
    setFormData({
      name: category.name || "",
      description: category.description || "",
    });
    if (statusMessage.text) setStatusMessage({ type: "", text: "" });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (statusMessage.text) setStatusMessage({ type: "", text: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedDesc = formData.description.trim();

    if (!trimmedName) {
      setStatusMessage({ type: "error", text: "Category name is required." });
      return;
    }

    const isDuplicate = categories.some(
      (cat) =>
        cat._id !== editingCategoryId &&
        cat.name?.toLowerCase() === trimmedName.toLowerCase(),
    );
    if (isDuplicate) {
      setStatusMessage({
        type: "error",
        text: `A category named "${trimmedName}" already exists.`,
      });
      return;
    }

    setStatusMessage({ type: "", text: "" });

    const payload = {
      name: trimmedName,
      description: trimmedDesc,
    };

    try {
      if (editingCategoryId) {
        await UpdateFincaeCategory({
          id: editingCategoryId,
          body: payload,
        });

        resetForm();
        setStatusMessage({
          type: "success",
          text: "Expense category updated successfully!",
        });
      } else {
        await addCategory(payload);

        resetForm();
        setStatusMessage({
          type: "success",
          text: "Expense category created successfully!",
        });
      }
    } catch (err: any) {
      setStatusMessage({
        type: "error",
        text:
          err?.message ||
          (editingCategoryId
            ? "Something went wrong while updating the category."
            : "Something went wrong while creating the category."),
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingCategory) return;

    setStatusMessage({ type: "", text: "" });

    try {
      await DeleteCategory({ id: deletingCategory._id });

      if (editingCategoryId === deletingCategory._id) {
        resetForm();
      }
      setStatusMessage({
        type: "success",
        text: `Removed "${deletingCategory.name}".`,
      });
      setDeletingCategory(null);
    } catch (err: any) {
      setStatusMessage({
        type: "error",
        text:
          err?.message || "Something went wrong while deleting the category.",
      });
      setDeletingCategory(null);
    }
  };

  const formatDate = (isoString?: string) => {
    if (!isoString) return "";
    return new Date(isoString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const filteredCategories = categories.filter(
    (cat) =>
      cat.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const displayError =
    statusMessage.type === "error"
      ? statusMessage.text
      : isError
        ? (error as Error)?.message || "Could not fetch categories."
        : "";

  const isEditing = Boolean(editingCategoryId);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 text-slate-800">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Expense Categories
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage and organize expense classifications for your finance
              module.
            </p>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 w-fit">
            Active Categories: {categories.length}
          </span>
        </div>

        {/* Status / Query Error Alert */}
        {(displayError || statusMessage.type === "success") && (
          <div
            className={`p-4 rounded-xl border text-sm font-medium flex items-center justify-between ${
              displayError
                ? "bg-red-50 border-red-200 text-red-700"
                : "bg-emerald-50 border-emerald-200 text-emerald-800"
            }`}
          >
            <span>{displayError || statusMessage.text}</span>
            <button
              type="button"
              onClick={() => setStatusMessage({ type: "", text: "" })}
              className="text-xs opacity-70 hover:opacity-100 ml-4"
            >
              ✕
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Create / Edit Category Form */}
          <div
            className={`lg:col-span-5 bg-white rounded-2xl shadow-sm border p-6 transition ${
              isEditing
                ? "border-[#064e3b] ring-2 ring-[#064e3b]/10"
                : "border-slate-200"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="text-lg font-semibold text-slate-900">
                {isEditing ? "Edit Category" : "Create New Category"}
              </h2>
              {isEditing && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 transition"
                >
                  Cancel
                </button>
              )}
            </div>
            <p className="text-xs text-slate-500 mb-5">
              Category names must be unique regardless of case.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Category Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="e.g., Fuel"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35] transition"
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  placeholder="e.g., Vehicle fuel"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35] transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 rounded-xl bg-[#064e3b] hover:bg-[#053f30] text-white font-medium text-sm shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {isEditing ? "Updating..." : "Creating..."}
                  </>
                ) : isEditing ? (
                  "Update Category"
                ) : (
                  "+ Create Category"
                )}
              </button>
            </form>
          </div>

          {/* Right Side: Active Categories List */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-slate-900">
                Active Categories
              </h2>
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-3.5 py-1.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/30 focus:border-[#FF6B35] w-full sm:w-60"
              />
            </div>

            {isLoading ? (
              <div className="p-10 text-center text-sm text-slate-500">
                Loading categories...
              </div>
            ) : filteredCategories.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-sm font-medium text-slate-700">
                  No categories found
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {searchQuery
                    ? "Try adjusting your search query."
                    : "Create your first expense category using the form."}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {filteredCategories.map((category, index) => {
                  const isCurrentEdit = editingCategoryId === category._id;
                  return (
                    <div
                      key={category._id || index}
                      className={`p-4 sm:px-6 transition flex items-start justify-between gap-4 ${
                        isCurrentEdit
                          ? "bg-emerald-50/50"
                          : "hover:bg-slate-50/80"
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h3 className="text-sm font-semibold text-slate-900">
                            {category.name}
                          </h3>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-50 text-emerald-700">
                            Active
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 break-words">
                          {category.description || "No description provided"}
                        </p>
                        {category.createdAt && (
                          <p className="text-[11px] text-slate-400 pt-0.5">
                            Added {formatDate(category.createdAt)}
                          </p>
                        )}
                      </div>

                      {/* Edit & Delete Icon Buttons */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleSelectEdit(category)}
                          title={`Edit ${category.name}`}
                          aria-label={`Edit ${category.name}`}
                          className={`p-2 rounded-lg transition ${
                            isCurrentEdit
                              ? "text-[#064e3b] bg-emerald-100"
                              : "text-slate-500 hover:text-[#064e3b] hover:bg-emerald-50"
                          }`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="w-4 h-4"
                          >
                            <path d="m5.433 13.917 1.262-3.155A4 4 0 0 1 7.58 9.42l6.92-6.918a2.121 2.121 0 0 1 3 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 0 1-.65-.65Z" />
                            <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0 0 10 3H4.75A2.75 2.75 0 0 0 2 5.75v9.5A2.75 2.75 0 0 0 4.75 18h9.5A2.75 2.75 0 0 0 17 15.25V10a.75.75 0 0 0-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5Z" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeletingCategory(category)}
                          title={`Delete ${category.name}`}
                          aria-label={`Delete ${category.name}`}
                          className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="w-4 h-4"
                          >
                            <path
                              fillRule="evenodd"
                              d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deletingCategory && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-sm p-6 space-y-4">
            <h3 className="text-base font-semibold text-slate-900">
              Delete Category
            </h3>
            <p className="text-sm text-slate-600">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-900">
                {deletingCategory.name}
              </span>
              ?
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeletingCategory(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition disabled:opacity-50 flex items-center gap-2"
              >
                {isDeleting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
