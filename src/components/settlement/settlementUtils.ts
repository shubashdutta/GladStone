import type { CreateSettlementPayload } from "../../service/settlements.service";
import type {
  SettlementAdjustment,
  SettlementBreakdown,
  SettlementFormData,
  SettlementRecord,
} from "./SettlementTypes";

export const createAdjustment = (): SettlementAdjustment => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  label: "",
  type: "earning",
  amount: 0,
  remarks: "",
});

export const createEmptyForm = (): SettlementFormData => ({
  employee: "",
  exitType: "resignation",
  reason: "",
  lastWorkingDate: new Date().toISOString().slice(0, 10),
  gratuityOverride: 0,
  leaveEncashmentDays: 0,
  adjustments: [],
});

export const getBreakdown = (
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

export const createSettlementPayload = (
  formData: SettlementFormData,
): CreateSettlementPayload => ({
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
});
