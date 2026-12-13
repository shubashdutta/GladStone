import React, { useMemo, useState } from "react";

import { useGetAllEmployee } from "@/hooks/employee.hook";
import {
  useApproveSettlement,
  useCreateSettlement,
  useDeleteSettlement,
  useGetSettlementList,
  usePaySettlement,
  useUpdateSettlement,
} from "@/hooks/usesettlement.hook";

import type { CreateSettlementPayload } from "@/service/settlements.service";

import SettlementForm from "./SettlementForm";
import SettlementDirectory from "./SettlementDirectory";
import SettlementSummary from "./SettlementSummary";

import type {
  EmployeeOption,
  SettlementAdjustment,
  SettlementBreakdown,
  SettlementFormData,
  SettlementRecord,
  SettlementSummaryData,
} from "./SettlementTypes";

interface ApiSettlement {
  _id: string;
  employee:
    | {
        _id: string;
        name: string;
        email?: string;
        contact?: string;
      }
    | string;
  exitType: "resignation" | "termination";
  reason?: string;
  lastWorkingDate: string;
  gratuityOverride?: number;
  gratuityAmount?: number;
  leaveEncashmentDays?: number;
  leaveEncashmentAmount?: number;
  adjustments?: Array<{
    _id?: string;
    id?: string;
    label?: string;
    type?: "earning" | "deduction";
    amount?: number;
    remarks?: string;
  }>;
  totalEarnings?: number;
  totalDeductions?: number;
  netPayable?: number;
  status?: string;
  createdAt: string;
}

interface SettlementApiResponse {
  success: boolean;
  settlements: {
    items: ApiSettlement[];
    page: number;
    limit: number;
    total: number;
  };
}

const createAdjustment = (): SettlementAdjustment => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  label: "",
  type: "earning",
  amount: 0,
  remarks: "",
});

const createEmptyForm = (): SettlementFormData => ({
  employee: "",
  exitType: "resignation",
  reason: "",
  lastWorkingDate: new Date().toISOString().slice(0, 10),
  gratuityOverride: 0,
  leaveEncashmentDays: 0,
  adjustments: [],
});

const normalizeSettlement = (item: ApiSettlement): SettlementRecord => {
  const isObj = typeof item.employee === "object" && item.employee !== null;

  return {
    _id: item._id,
    employee: isObj ? item.employee._id : item.employee,
    employeeName: isObj ? item.employee.name : "Unknown Employee",
    exitType: item.exitType,
    reason: item.reason ?? "",
    lastWorkingDate: item.lastWorkingDate
      ? item.lastWorkingDate.slice(0, 10)
      : "",
    gratuityOverride: Number(item.gratuityOverride ?? item.gratuityAmount ?? 0),
    leaveEncashmentDays: Number(item.leaveEncashmentDays ?? 0),
    adjustments: (item.adjustments ?? []).map((adj, index) => ({
      id: adj._id ?? adj.id ?? `${item._id}-${index}`,
      label: adj.label ?? "",
      type: adj.type ?? "earning",
      amount: Number(adj.amount ?? 0),
      remarks: adj.remarks ?? "",
    })),
    createdAt: item.createdAt,
    totalEarnings: Number(item.totalEarnings ?? 0),
    totalDeductions: Number(item.totalDeductions ?? 0),
    netPayable: Number(item.netPayable ?? 0),
    status: item.status,
  };
};

const getBreakdown = (
  record: SettlementFormData | SettlementRecord,
): SettlementBreakdown => {
  if ("netPayable" in record && record.netPayable !== undefined) {
    const gratuity = Number(record.gratuityOverride ?? 0);
    const totalEarnings = Number(record.totalEarnings ?? 0);

    return {
      gratuity,
      earnings: totalEarnings - gratuity,
      deductions: Number(record.totalDeductions ?? 0),
      netTotal: Number(record.netPayable),
    };
  }

  const { earnings, deductions } = record.adjustments.reduce(
    (acc, adj) => {
      const amount = Number(adj.amount) || 0;
      if (adj.type === "earning") acc.earnings += amount;
      else acc.deductions += amount;
      return acc;
    },
    { earnings: 0, deductions: 0 },
  );

  const gratuity = Number(record.gratuityOverride) || 0;

  return {
    gratuity,
    earnings,
    deductions,
    netTotal: gratuity + earnings - deductions,
  };
};

const SettlementPage: React.FC = () => {
  const [formData, setFormData] = useState<SettlementFormData>(createEmptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [exitFilter, setExitFilter] = useState("all");
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const { mutateAsync: createSettlement, isPending: isCreating } =
    useCreateSettlement();
  const { mutateAsync: updateSettlement, isPending: isUpdating } =
    useUpdateSettlement();
  const { mutateAsync: approveSettlement, isPending: isApproving } =
    useApproveSettlement();
  const { mutateAsync: paySettlement, isPending: isPaying } =
    usePaySettlement();
  const { mutateAsync: deleteSettlement, isPending: isDeleting } =
    useDeleteSettlement();

  const {
    data: settlementResponse,
    isLoading: isLoadingSettlements,
    isError: isSettlementError,
    refetch: refetchSettlements,
  } = useGetSettlementList();

  const { data: employeeData } = useGetAllEmployee({
    page: 1,
    limit: 100,
  });

  const employees: EmployeeOption[] = employeeData?.employees?.results ?? [];

  const settlements = useMemo<SettlementRecord[]>(() => {
    const items =
      (settlementResponse as SettlementApiResponse | undefined)?.settlements
        ?.items ?? [];
    return items.map(normalizeSettlement);
  }, [settlementResponse]);

  const isSubmitting = isCreating || isUpdating;

  const resetForm = () => {
    setEditingId(null);
    setFormData(createEmptyForm());
  };

  const handleFieldChange: React.ChangeEventHandler<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  > = (event) => {
    const { name, value, type } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleAdjustmentChange = (
    id: string,
    field: keyof SettlementAdjustment,
    value: string | number,
  ) => {
    setFormData((current) => ({
      ...current,
      adjustments: current.adjustments.map((adj) =>
        adj.id === id
          ? { ...adj, [field]: field === "amount" ? Number(value) : value }
          : adj,
      ),
    }));
  };

  const handleAddAdjustment = () => {
    setFormData((current) => ({
      ...current,
      adjustments: [...current.adjustments, createAdjustment()],
    }));
  };

  const handleRemoveAdjustment = (id: string) => {
    setFormData((current) => ({
      ...current,
      adjustments: current.adjustments.filter((adj) => adj.id !== id),
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!formData.employee.trim()) {
      setStatus({ type: "error", text: "Please select an employee." });
      return;
    }

    if (!formData.lastWorkingDate) {
      setStatus({ type: "error", text: "Last working date is required." });
      return;
    }

    const payload: CreateSettlementPayload = {
      employee: formData.employee,
      exitType: formData.exitType,
      reason: formData.reason.trim(),
      lastWorkingDate: formData.lastWorkingDate,
      gratuityOverride: Number(formData.gratuityOverride) || 0,
      leaveEncashmentDays: Number(formData.leaveEncashmentDays) || 0,
      adjustments: formData.adjustments
        .filter((adj) => adj.label.trim() || adj.amount > 0)
        .map((adj) => ({
          label: adj.label.trim() || "Adjustment",
          type: adj.type,
          amount: Number(adj.amount) || 0,
          remarks: adj.remarks?.trim() || "",
        })),
    };

    try {
      if (editingId) {
        await updateSettlement({ id: editingId, body: payload });
        await refetchSettlements();
        setStatus({
          type: "success",
          text: "Settlement updated successfully.",
        });
      } else {
        await createSettlement(payload);
        await refetchSettlements();
        setStatus({
          type: "success",
          text: "Settlement created successfully.",
        });
      }
      resetForm();
    } catch (error) {
      setStatus({
        type: "error",
        text:
          error instanceof Error ? error.message : "Could not save settlement.",
      });
    }
  };

  const handleEdit = (record: SettlementRecord) => {
    setEditingId(record._id);
    setSelectedId(record._id);
    setFormData({
      employee: record.employee,
      exitType: record.exitType,
      reason: record.reason,
      lastWorkingDate: record.lastWorkingDate,
      gratuityOverride: record.gratuityOverride,
      leaveEncashmentDays: record.leaveEncashmentDays,
      adjustments: record.adjustments.map((adj) => ({ ...adj })),
    });
    setStatus(null);
  };

  const handleApprove = async (record: SettlementRecord) => {
    if (busyId || isApproving) return;
    setBusyId(record._id);
    setStatus(null);
    try {
      await approveSettlement(record._id);
      await refetchSettlements();
      setStatus({ type: "success", text: "Settlement approved." });
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err instanceof Error ? err.message : "Could not approve settlement.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handlePay = async (record: SettlementRecord) => {
    if (busyId || isPaying) return;
    setBusyId(record._id);
    setStatus(null);
    try {
      await paySettlement(record._id);
      await refetchSettlements();
      setStatus({
        type: "success",
        text: "Cash payment recorded and employee account closed.",
      });
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Could not record payment.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (record: SettlementRecord) => {
    if (busyId || isDeleting) return;
    setBusyId(record._id);
    setStatus(null);
    try {
      await deleteSettlement(record._id);
      await refetchSettlements();
      if (editingId === record._id) resetForm();
      if (selectedId === record._id) setSelectedId(null);
      setStatus({ type: "success", text: "Settlement cancelled." });
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err instanceof Error ? err.message : "Could not delete settlement.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const summary = useMemo<SettlementSummaryData>(() => {
    return settlements.reduce(
      (acc, record) => {
        const breakdown = getBreakdown(record);
        acc.totalEarnings += breakdown.earnings + breakdown.gratuity;
        acc.totalDeductions += breakdown.deductions;
        acc.totalNet += breakdown.netTotal;
        return acc;
      },
      { totalEarnings: 0, totalDeductions: 0, totalNet: 0 },
    );
  }, [settlements]);

  const filteredRecords = useMemo(() => {
    const search = searchQuery.trim().toLowerCase();
    return settlements.filter((record) => {
      const matchesExit =
        exitFilter === "all" || record.exitType === exitFilter;
      const matchesSearch =
        !search ||
        record.employeeName.toLowerCase().includes(search) ||
        record.employee.toLowerCase().includes(search) ||
        record.reason.toLowerCase().includes(search) ||
        record.exitType.toLowerCase().includes(search);
      return matchesExit && matchesSearch;
    });
  }, [settlements, exitFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#f4f6f8] p-5 text-slate-800 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Final Settlements
            </h1>
            <p className="text-sm text-slate-500">
              Manage employee exit settlements.
            </p>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold transition hover:bg-slate-50"
            >
              Exit Edit Mode
            </button>
          )}
        </div>

        <SettlementSummary count={settlements.length} summary={summary} />

        {status && (
          <div
            role="alert"
            className={`rounded-xl border px-4 py-3 text-sm ${
              status.type === "error"
                ? "border-rose-200 bg-rose-50 text-rose-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            {status.text}
          </div>
        )}

        {isLoadingSettlements && (
          <div className="rounded-xl border bg-white p-6 text-center text-sm text-slate-500">
            Loading settlements...
          </div>
        )}

        {isSettlementError && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            Could not load settlements. Please try again.
            <button
              type="button"
              onClick={() => refetchSettlements()}
              className="ml-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <SettlementForm
            formData={formData}
            employees={employees}
            isEditing={Boolean(editingId)}
            isCreating={isSubmitting}
            liveBreakdown={getBreakdown(formData)}
            onFieldChange={handleFieldChange}
            onAdjustmentChange={handleAdjustmentChange}
            onAddAdjustment={handleAddAdjustment}
            onRemoveAdjustment={handleRemoveAdjustment}
            onSubmit={handleSubmit}
            onCancel={resetForm}
          />

          <SettlementDirectory
            records={filteredRecords}
            selectedId={selectedId}
            editingId={editingId}
            searchQuery={searchQuery}
            exitFilter={exitFilter}
            busyId={busyId}
            getBreakdown={getBreakdown}
            onSearchChange={setSearchQuery}
            onFilterChange={setExitFilter}
            onSelect={setSelectedId}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onApprove={handleApprove}
            onPay={handlePay}
          />
        </div>
      </div>
    </div>
  );
};

export default SettlementPage;
