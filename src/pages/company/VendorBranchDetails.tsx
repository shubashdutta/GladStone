import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCalendar,
  FiEdit2,
  FiMail,
  FiMapPin,
  FiPhone,
  FiTrash2,
  FiUser,
} from "react-icons/fi";
import {
  useDeleteVendorBranch,
  useGetVendorBranchById,
} from "@/hooks/vendorBranch.hook";
import PATH from "@/constants/path";
import { getValue } from "@/utils/object";
import { showErrorMessage, showSuccessMessage } from "@/utils/toast";
import DeleteModal from "@/components/modal/DeleteModal";
import AddVendorBranchModal from "@/components/modal/company/vendor/AddVendorBranchModal";
import PermissionWrapper from "@/layout/PermissionWrapper";
import { PERMISSION } from "@/config/permissions.config";

interface VendorBranchDetail {
  _id: string;
  vendor?: {
    _id?: string;
    companyName?: string;
  };
  branchName?: string;
  branchEmail?: string;
  branchPhoneNumber?: string;
  contactPersonName?: string;
  contactPersonMobile?: string;
  state?: string;
  city?: string;
  street?: string;
  area?: string;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface VendorBranchByIdResponse {
  success?: boolean;
  vendorBranch?: VendorBranchDetail;
}

const FieldCard = ({
  label,
  value,
  icon,
}: {
  label: string;
  value?: string;
  icon?: React.ReactNode;
}) => (
  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
      {icon}
      <span>{label}</span>
    </div>
    <p className="mt-1.5 break-words text-sm font-semibold text-slate-900">
      {value || "—"}
    </p>
  </div>
);

const VendorBranchDetails: React.FC = () => {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const { data, isLoading, isError } = useGetVendorBranchById(id);
  const { mutateAsync: deleteBranch, isPending: isDeleting } =
    useDeleteVendorBranch();

  const branch = useMemo<VendorBranchDetail | null>(() => {
    const res = data as VendorBranchByIdResponse | undefined;
    return res?.vendorBranch?._id ? res.vendorBranch : null;
  }, [data]);

  const handleDelete = async () => {
    if (!id) return;
    try {
      const res = await deleteBranch(id);
      showSuccessMessage(
        getValue(res, "message") || "Vendor branch deleted successfully.",
      );
      setDeleteOpen(false);
      navigate(PATH.vendorBranch);
    } catch (err) {
      showErrorMessage(
        getValue(err, "message") || "Could not delete vendor branch.",
      );
    }
  };

  const formatDate = (iso?: string) => {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="px-8 py-6">
        <div className="animate-pulse space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="h-7 w-64 rounded-lg bg-slate-200" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-24 rounded-xl bg-slate-100" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError || !branch) {
    return (
      <div className="px-8 py-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Vendor branch not found
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Unable to load details for this vendor branch.
          </p>
          <button
            type="button"
            onClick={() => navigate(PATH.vendorBranch)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <FiArrowLeft className="h-4 w-4" />
            Back to Vendor Branches
          </button>
        </div>
      </div>
    );
  }

  const combinedAddress =
    [branch.street, branch.area, branch.city, branch.state]
      .filter(Boolean)
      .join(", ") || "—";

  return (
    <div className="space-y-6 px-8 py-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(PATH.vendorBranch)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <FiArrowLeft className="h-4 w-4" />
            Back
          </button>

          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold text-slate-900">
                {branch.branchName || "Branch Details"}
              </h1>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                {branch.isDeleted ? "Inactive" : "Active"}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-xs text-slate-400">
              ID: {branch._id}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <PermissionWrapper
            permissions={[PERMISSION.MANAGE_VENDOR, PERMISSION.UPDATE_VENDOR]}
          >
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
            >
              <FiEdit2 className="h-4 w-4" />
              Edit
            </button>
          </PermissionWrapper>

          <PermissionWrapper
            permissions={[PERMISSION.MANAGE_VENDOR, PERMISSION.DELETE_VENDOR]}
          >
            <button
              type="button"
              onClick={() => setDeleteOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              <FiTrash2 className="h-4 w-4" />
              Delete
            </button>
          </PermissionWrapper>
        </div>
      </div>

      {/* Parent Vendor Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50/70 via-white to-sky-50/60 p-5 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <FiBriefcase className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Parent Vendor Company
            </p>
            <h2 className="text-lg font-bold text-slate-900">
              {branch.vendor?.companyName || "—"}
            </h2>
          </div>
        </div>

        {branch.vendor?._id && (
          <button
            type="button"
            onClick={() =>
              navigate(`${PATH.vendordetails}/${branch.vendor?._id}`)
            }
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            Open Vendor Details
          </button>
        )}
      </div>

      {/* Branch & Contact Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-base font-bold text-slate-900">
            Branch & Contact Details
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldCard
              label="Branch Name"
              value={branch.branchName}
              icon={<FiBriefcase className="h-3.5 w-3.5 text-indigo-600" />}
            />
            <FieldCard
              label="Branch Email"
              value={branch.branchEmail}
              icon={<FiMail className="h-3.5 w-3.5 text-indigo-600" />}
            />
            <FieldCard
              label="Branch Phone"
              value={branch.branchPhoneNumber}
              icon={<FiPhone className="h-3.5 w-3.5 text-indigo-600" />}
            />
            <FieldCard
              label="Created At"
              value={formatDate(branch.createdAt)}
              icon={<FiCalendar className="h-3.5 w-3.5 text-indigo-600" />}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-base font-bold text-slate-900">
            Primary Contact Person
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldCard
              label="Contact Name"
              value={branch.contactPersonName}
              icon={<FiUser className="h-3.5 w-3.5 text-sky-600" />}
            />
            <FieldCard
              label="Contact Mobile"
              value={branch.contactPersonMobile}
              icon={<FiPhone className="h-3.5 w-3.5 text-sky-600" />}
            />
            <div className="sm:col-span-2">
              <FieldCard
                label="Complete Address"
                value={combinedAddress}
                icon={<FiMapPin className="h-3.5 w-3.5 text-sky-600" />}
              />
            </div>
          </div>
        </section>
      </div>

      {/* Address Breakdown */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-base font-bold text-slate-900">
          Location Breakdown
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FieldCard label="State" value={branch.state} />
          <FieldCard label="City" value={branch.city} />
          <FieldCard label="Area" value={branch.area} />
          <FieldCard label="Street" value={branch.street} />
        </div>
      </section>

      <DeleteModal
        visible={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        setVisible={setDeleteOpen}
        isPending={isDeleting}
        handleDelete={handleDelete}
        title="Delete Vendor Branch"
      />

      {editOpen && (
        <AddVendorBranchModal
          visible={editOpen}
          branchId={id}
          vendorId={branch.vendor?._id}
          onClose={() => setEditOpen(false)}
          setVisible={setEditOpen}
          title="Update Vendor Branch"
        />
      )}
    </div>
  );
};

export default VendorBranchDetails;
