import React, { useMemo, useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiMapPin,
  FiMail,
  FiPhone,
  FiShield,
  FiRotateCcw,
} from "react-icons/fi";

interface BranchItem {
  id: string;
  name: string;
  code: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state?: string;
  country: string;
  postalCode?: string;
  email?: string;
  phone?: string;
  isHeadOffice: boolean;
  status: "ACTIVE" | "INACTIVE";
}

const initialBranches: BranchItem[] = [
  {
    id: "1",
    name: "Kathmandu Main Branch",
    code: "KTM-01",
    addressLine1: "Putalisadak, Ram Shah Path, 3rd Floor, Metro Plaza",
    city: "Kathmandu",
    state: "Bagmati Province",
    country: "Nepal",
    postalCode: "44600",
    email: "ktm@babyeducation.com",
    phone: "+977-1-4500123",
    isHeadOffice: true,
    status: "ACTIVE",
  },
];

const BranchPage: React.FC = () => {
  const [branches, setBranches] = useState<BranchItem[]>(initialBranches);
  const [searchQuery, setSearchQuery] = useState("");

  const [branchName, setBranchName] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [country, setCountry] = useState("Nepal");
  const [postalCode, setPostalCode] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [isHeadOffice, setIsHeadOffice] = useState(false);

  const resetForm = () => {
    setBranchName("");
    setAddressLine1("");
    setAddressLine2("");
    setCity("");
    setStateName("");
    setCountry("Nepal");
    setPostalCode("");
    setContactEmail("");
    setContactPhone("");
    setIsHeadOffice(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!branchName.trim() || !addressLine1.trim() || !city.trim()) return;

    const nextNumber = branches.length + 1;
    const generatedCode = `BR-${String(nextNumber).padStart(2, "0")}`;

    const newItem: BranchItem = {
      id: `${Date.now()}`,
      name: branchName.trim(),
      code: generatedCode,
      addressLine1: addressLine1.trim(),
      addressLine2: addressLine2.trim() || undefined,
      city: city.trim(),
      state: stateName.trim() || undefined,
      country: country.trim() || "Nepal",
      postalCode: postalCode.trim() || undefined,
      email: contactEmail.trim() || undefined,
      phone: contactPhone.trim() || undefined,
      isHeadOffice,
      status: "ACTIVE",
    };

    setBranches((prev) => [newItem, ...prev]);
    resetForm();
  };

  const filteredBranches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return branches;
    return branches.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.addressLine1.toLowerCase().includes(q) ||
        (b.email && b.email.toLowerCase().includes(q)),
    );
  }, [branches, searchQuery]);

  const headOfficeCount = branches.filter((b) => b.isHeadOffice).length;
  const activeCount = branches.filter((b) => b.status === "ACTIVE").length;

  return (
    <div className="min-h-full bg-[#f8fafc] text-slate-800 space-y-6">
      {/* Top Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Branch Management
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Default: ACTIVE
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Manage organization branches, locations, head office status, and
            contact channels.
          </p>
        </div>

        {/* Quick KPI Pills */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
          <div className="px-3.5 py-2 rounded-xl bg-primary/8 border border-primary/20">
            <div className="text-[11px] font-medium text-primaryDark">
              Total
            </div>
            <div className="text-base font-bold text-primaryDark mt-0.5">
              {branches.length}
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200/70">
            <div className="text-[11px] font-medium text-emerald-700">
              Active
            </div>
            <div className="text-base font-bold text-emerald-800 mt-0.5">
              {activeCount}
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-purple-50/80 border border-purple-200/70">
            <div className="text-[11px] font-medium text-purple-800">
              Head Office
            </div>
            <div className="text-base font-bold text-purple-900 mt-0.5">
              {headOfficeCount}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Create Branch Form */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="px-6 py-4 bg-slate-50/70 border-b border-slate-200/70 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Create New Branch
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Branch code is generated automatically on creation.
              </p>
            </div>
            <span className="w-9 h-9 rounded-xl bg-primary/12 text-primary flex items-center justify-center">
              <FiPlus className="text-lg" />
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Branch Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={branchName}
                onChange={(e) => setBranchName(e.target.value)}
                placeholder="e.g. Pokhara Regional Branch"
                className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Address Line 1 <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={addressLine1}
                onChange={(e) => setAddressLine1(e.target.value)}
                placeholder="Street, building or ward no."
                className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Address Line 2
              </label>
              <input
                type="text"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
                placeholder="Landmark, floor or area (optional)"
                className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  City <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Pokhara"
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  State / Province
                </label>
                <input
                  type="text"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  placeholder="e.g. Gandaki Province"
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Country
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Postal Code
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="e.g. 33700"
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="branch@example.com"
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Contact Phone
                </label>
                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+977-61-520100"
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>
            </div>

            {/* Head Office Switch Card */}
            <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-primary/40 cursor-pointer transition">
              <div className="flex items-center gap-2.5">
                <FiShield className="text-primary text-base shrink-0" />
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-800">
                    Set as Head Office
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Mark this branch as primary headquarters
                  </div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={isHeadOffice}
                onChange={(e) => setIsHeadOffice(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer"
              />
            </label>

            {/* Action Buttons in Sidebar Purple Theme */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="submit"
                className="flex-1 h-10 px-4 rounded-xl bg-primary hover:bg-primaryDark text-white text-sm font-semibold shadow-xs transition cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <FiPlus className="text-base" />
                <span>Add Branch</span>
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="h-10 px-4 rounded-xl bg-primary/8 hover:bg-primary/15 text-primaryDark text-sm font-medium border border-primary/20 transition cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <FiRotateCcw className="text-sm" />
                <span>Clear</span>
              </button>
            </div>
          </form>
        </section>

        {/* Right: Branch Directory Table */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="px-6 py-4 bg-slate-50/70 border-b border-slate-200/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Branch Directory ({filteredBranches.length})
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                All registered branches with location &amp; contact details
              </p>
            </div>

            {/* Search Box */}
            <div className="relative w-full sm:w-60">
              <FiSearch className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search branch, city, code..."
                className="w-full h-9 pl-9 pr-3 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 bg-white text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-5">Branch</th>
                  <th className="py-3.5 px-5">Location</th>
                  <th className="py-3.5 px-5">Contact</th>
                  <th className="py-3.5 px-5">Role &amp; Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredBranches.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-12 px-5 text-center text-sm text-slate-500"
                    >
                      No branches match your search.
                    </td>
                  </tr>
                ) : (
                  filteredBranches.map((branch) => {
                    const locationSubtext = [
                      branch.addressLine2,
                      branch.state,
                      branch.country,
                      branch.postalCode,
                    ]
                      .filter(Boolean)
                      .join(", ");

                    return (
                      <tr
                        key={branch.id}
                        className="hover:bg-slate-50/80 transition-colors align-top"
                      >
                        {/* Branch Name + Code */}
                        <td className="py-4 px-5">
                          <div className="font-semibold text-slate-900">
                            {branch.name}
                          </div>
                          <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-primary/10 text-primaryDark border border-primary/20">
                            {branch.code}
                          </span>
                        </td>

                        {/* Location Details */}
                        <td className="py-4 px-5 max-w-[250px]">
                          <div className="flex items-start gap-1.5 text-xs font-semibold text-slate-800">
                            <FiMapPin className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                            <span>
                              {branch.addressLine1}, {branch.city}
                            </span>
                          </div>
                          {locationSubtext && (
                            <p className="text-[11px] text-slate-500 mt-1 pl-5 leading-relaxed">
                              {locationSubtext}
                            </p>
                          )}
                        </td>

                        {/* Contact Email & Phone */}
                        <td className="py-4 px-5 text-xs space-y-1.5">
                          {branch.email ? (
                            <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                              <FiMail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate max-w-[180px]">
                                {branch.email}
                              </span>
                            </div>
                          ) : (
                            <div className="text-slate-400">No email</div>
                          )}

                          {branch.phone ? (
                            <div className="flex items-center gap-1.5 text-slate-500">
                              <FiPhone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span>{branch.phone}</span>
                            </div>
                          ) : (
                            <div className="text-slate-400">No phone</div>
                          )}
                        </td>

                        {/* Role & Status Badges */}
                        <td className="py-4 px-5 whitespace-nowrap">
                          <div className="flex flex-col items-start gap-1.5">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold ${
                                branch.isHeadOffice
                                  ? "bg-primary/12 text-primaryDark border border-primary/25"
                                  : "bg-slate-100 text-slate-600 border border-slate-200/60"
                              }`}
                            >
                              {branch.isHeadOffice ? "Head Office" : "Branch"}
                            </span>

                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              {branch.status}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BranchPage;
