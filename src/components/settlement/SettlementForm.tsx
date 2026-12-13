import React from "react";
import type {
  AdjustmentType,
  EmployeeOption,
  SettlementAdjustment,
  SettlementFormData,
} from "./SettlementTypes";

interface SettlementFormProps {
  formData: SettlementFormData;
  employees: EmployeeOption[];
  isEditing: boolean;
  isCreating: boolean;
  liveBreakdown: {
    gratuity: number;
    earnings: number;
    deductions: number;
    netTotal: number;
  };
  onFieldChange: React.ChangeEventHandler<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >;
  onAdjustmentChange: (
    id: string,
    field: keyof SettlementAdjustment,
    value: string | number,
  ) => void;
  onAddAdjustment: () => void;
  onRemoveAdjustment: (id: string) => void;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  onCancel: () => void;
}

const fieldClass =
  "w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/40 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/25 focus:border-[#FF6B35] transition";

const SettlementForm: React.FC<SettlementFormProps> = ({
  formData,
  employees,
  isEditing,
  isCreating,
  liveBreakdown,
  onFieldChange,
  onAdjustmentChange,
  onAddAdjustment,
  onRemoveAdjustment,
  onSubmit,
  onCancel,
}) => (
  <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
      <div>
        <h2 className="text-base font-semibold text-slate-900">
          {isEditing ? "Update Settlement" : "Create Settlement"}
        </h2>
        <p className="text-xs text-slate-500">
          Configure exit terms and adjustments
        </p>
      </div>
      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#064e3b]">
        {isEditing ? "Editing" : "Draft"}
      </span>
    </div>

    <form onSubmit={onSubmit} className="p-6 space-y-4">
      <div>
        <label htmlFor="employee" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
          Employee <span className="text-[#FF6B35]">*</span>
        </label>
        <select id="employee" name="employee" required value={formData.employee} onChange={onFieldChange} className={fieldClass}>
          <option value="">Select employee</option>
          {employees.map((employee) => (
            <option key={employee._id} value={employee._id}>{employee.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="exitType" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Exit Type</label>
          <select id="exitType" name="exitType" value={formData.exitType} onChange={onFieldChange} className={fieldClass}>
            <option value="resignation">resignation</option>
            <option value="termination">termination</option>
          </select>
        </div>
        <div>
          <label htmlFor="lastWorkingDate" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Last Working Date</label>
          <input id="lastWorkingDate" name="lastWorkingDate" type="date" value={formData.lastWorkingDate} onChange={onFieldChange} className={fieldClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="gratuityOverride" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Gratuity Override</label>
          <input id="gratuityOverride" name="gratuityOverride" type="number" min={0} value={formData.gratuityOverride} onChange={onFieldChange} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="leaveEncashmentDays" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Leave Encashment Days</label>
          <input id="leaveEncashmentDays" name="leaveEncashmentDays" type="number" min={0} value={formData.leaveEncashmentDays} onChange={onFieldChange} className={fieldClass} />
        </div>
      </div>

      <div>
        <label htmlFor="reason" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Reason</label>
        <textarea id="reason" name="reason" rows={2} placeholder="Optional exit notes or reason..." value={formData.reason} onChange={onFieldChange} className={`${fieldClass} resize-none`} />
      </div>

      <div className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Adjustments ({formData.adjustments.length})</span>
          <button type="button" onClick={onAddAdjustment} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-[#064e3b] hover:bg-emerald-100">+ Add Row</button>
        </div>
        <div className="space-y-2.5 max-h-56 overflow-y-auto">
          {formData.adjustments.map((adjustment) => (
            <div key={adjustment.id} className="p-3 rounded-xl border border-slate-200/90 bg-slate-50/80 space-y-2">
              <div className="flex items-center gap-2">
                <input type="text" placeholder="Label" value={adjustment.label} onChange={(event) => onAdjustmentChange(adjustment.id, "label", event.target.value)} className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs" />
                <select value={adjustment.type} onChange={(event) => onAdjustmentChange(adjustment.id, "type", event.target.value as AdjustmentType)} className="px-2 py-1.5 rounded-lg border text-xs">
                  <option value="earning">earning</option>
                  <option value="deduction">deduction</option>
                </select>
                <button type="button" onClick={() => onRemoveAdjustment(adjustment.id)} title="Remove row" className="p-1.5 text-slate-400 hover:text-rose-600">✕</button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input type="number" min={0} placeholder="Amount" value={adjustment.amount} onChange={(event) => onAdjustmentChange(adjustment.id, "amount", event.target.value)} className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs" />
                <input type="text" placeholder="Remarks" value={adjustment.remarks || ""} onChange={(event) => onAdjustmentChange(adjustment.id, "remarks", event.target.value)} className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-slate-900 text-white p-3.5 flex items-center justify-between">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-slate-400 block">Live Net Estimate</span>
          <span className="text-xs text-slate-300">Gratuity {liveBreakdown.gratuity.toLocaleString()} • Adjustments {(liveBreakdown.earnings - liveBreakdown.deductions).toLocaleString()}</span>
        </div>
        <span className="text-lg font-bold text-emerald-300">{liveBreakdown.netTotal.toLocaleString()}</span>
      </div>

      <div className="flex items-center gap-2.5 pt-1">
        {isEditing && <button type="button" onClick={onCancel} className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm">Cancel</button>}
        <button type="submit" disabled={isCreating} className="flex-1 py-2.5 px-4 rounded-xl bg-[#064e3b] disabled:opacity-60 text-white font-semibold text-sm">
          {isCreating ? "Saving..." : isEditing ? "Update Settlement" : "+ Save Settlement"}
        </button>
      </div>
    </form>
  </div>
);

export default SettlementForm;
