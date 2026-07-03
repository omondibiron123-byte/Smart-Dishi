"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Search, Edit2, Trash2, Eye, X, CheckCircle, AlertCircle, Users } from "lucide-react";

interface Family {
  id: number;
  familyName: string;
  headOfFamily: string;
  nationalId: string;
  phoneNumber: string;
  email: string | null;
  location: string;
  subCounty: string | null;
  county: string;
  numberOfDependents: number;
  numberOfChildren: number;
  numberOfElderly: number;
  specialNeeds: string | null;
  registrationDate: string;
  isActive: boolean;
  registeredBy: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function FamiliesPage() {
  const [families, setFamilies] = useState<Family[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingFamily, setEditingFamily] = useState<Family | null>(null);
  const [viewingFamily, setViewingFamily] = useState<Family | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [formData, setFormData] = useState({
    familyName: "",
    headOfFamily: "",
    nationalId: "",
    phoneNumber: "",
    email: "",
    location: "",
    subCounty: "",
    county: "",
    numberOfDependents: 1,
    numberOfChildren: 0,
    numberOfElderly: 0,
    specialNeeds: "",
    registeredBy: "",
    notes: "",
  });

  const fetchFamilies = useCallback(async () => {
    try {
      const res = await fetch("/api/families");
      const data = await res.json();
      if (data.success) setFamilies(data.data);
    } catch {
      // silent fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFamilies();
  }, [fetchFamilies]);

  const resetForm = () => {
    setFormData({
      familyName: "",
      headOfFamily: "",
      nationalId: "",
      phoneNumber: "",
      email: "",
      location: "",
      subCounty: "",
      county: "",
      numberOfDependents: 1,
      numberOfChildren: 0,
      numberOfElderly: 0,
      specialNeeds: "",
      registeredBy: "",
      notes: "",
    });
    setEditingFamily(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingFamily ? `/api/families?id=${editingFamily.id}` : "/api/families";
      const method = editingFamily ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: editingFamily ? "Family updated successfully" : "Family registered successfully" });
        resetForm();
        fetchFamilies();
      } else {
        setMessage({ type: "error", text: data.error || "An error occurred" });
      }
    } catch {
      setMessage({ type: "error", text: "Network error. Please try again." });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this family?")) return;
    try {
      const res = await fetch(`/api/families?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Family deleted successfully" });
        fetchFamilies();
      }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    }
  };

  const handleEdit = (family: Family) => {
    setEditingFamily(family);
    setFormData({
      familyName: family.familyName,
      headOfFamily: family.headOfFamily,
      nationalId: family.nationalId,
      phoneNumber: family.phoneNumber,
      email: family.email || "",
      location: family.location,
      subCounty: family.subCounty || "",
      county: family.county,
      numberOfDependents: family.numberOfDependents,
      numberOfChildren: family.numberOfChildren,
      numberOfElderly: family.numberOfElderly,
      specialNeeds: family.specialNeeds || "",
      registeredBy: family.registeredBy,
      notes: family.notes || "",
    });
    setShowForm(true);
  };

  const filtered = families.filter(
    (f) =>
      f.familyName.toLowerCase().includes(search.toLowerCase()) ||
      f.headOfFamily.toLowerCase().includes(search.toLowerCase()) ||
      f.nationalId.includes(search) ||
      f.phoneNumber.includes(search) ||
      f.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Families</h1>
          <p className="text-gray-500 mt-1">Manage registered beneficiary families</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="inline-flex items-center gap-2 bg-brand-600 text-white px-5 py-3 rounded-xl hover:bg-brand-700 transition-colors font-semibold"
        >
          <Plus className="w-5 h-5" />
          Register Family
        </button>
      </div>

      {/* Message */}
      {message && (
        <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {message.type === "success" ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span className="font-medium">{message.text}</span>
          <button onClick={() => setMessage(null)} className="ml-auto"><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search families by name, ID, phone, or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
        />
      </div>

      {/* Family Table */}
      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center text-gray-400">Loading families...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center">
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">No families found</p>
          <p className="text-gray-400 text-sm mt-1">Register a new family to get started</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Family</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">ID Number</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Dependents</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((family) => (
                  <tr key={family.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900">{family.headOfFamily}</div>
                      <div className="text-sm text-gray-500">{family.familyName}</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-gray-600">{family.nationalId}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{family.phoneNumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{family.location}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{family.numberOfDependents}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${family.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        {family.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => setViewingFamily(family)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleEdit(family)} className="p-2 text-gray-400 hover:text-warm-600 hover:bg-warm-50 rounded-lg transition-colors" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(family.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Family Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl my-8 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">{editingFamily ? "Edit Family" : "Register New Family"}</h2>
              <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Family Name *</label>
                  <input required value={formData.familyName} onChange={(e) => setFormData({ ...formData, familyName: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Head of Family *</label>
                  <input required value={formData.headOfFamily} onChange={(e) => setFormData({ ...formData, headOfFamily: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">National ID *</label>
                  <input required value={formData.nationalId} onChange={(e) => setFormData({ ...formData, nationalId: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number *</label>
                  <input required value={formData.phoneNumber} onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">County *</label>
                  <input required value={formData.county} onChange={(e) => setFormData({ ...formData, county: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location *</label>
                  <input required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Sub-County</label>
                  <input value={formData.subCounty} onChange={(e) => setFormData({ ...formData, subCounty: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Number of Dependents *</label>
                  <input type="number" required min={1} value={formData.numberOfDependents} onChange={(e) => setFormData({ ...formData, numberOfDependents: parseInt(e.target.value) || 1 })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Number of Children</label>
                  <input type="number" min={0} value={formData.numberOfChildren} onChange={(e) => setFormData({ ...formData, numberOfChildren: parseInt(e.target.value) || 0 })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Number of Elderly</label>
                  <input type="number" min={0} value={formData.numberOfElderly} onChange={(e) => setFormData({ ...formData, numberOfElderly: parseInt(e.target.value) || 0 })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Registered By *</label>
                  <input required value={formData.registeredBy} onChange={(e) => setFormData({ ...formData, registeredBy: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Special Needs</label>
                <textarea value={formData.specialNeeds} onChange={(e) => setFormData({ ...formData, specialNeeds: e.target.value })} rows={2} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Notes</label>
                <textarea value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} rows={2} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={resetForm} className="px-6 py-2.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold">
                  Cancel
                </button>
                <button type="submit" className="px-6 py-2.5 bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition-colors font-semibold">
                  {editingFamily ? "Update Family" : "Register Family"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewingFamily && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Family Details</h2>
              <button onClick={() => setViewingFamily(null)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: "Family Name", value: viewingFamily.familyName },
                { label: "Head of Family", value: viewingFamily.headOfFamily },
                { label: "National ID", value: viewingFamily.nationalId },
                { label: "Phone", value: viewingFamily.phoneNumber },
                { label: "Email", value: viewingFamily.email || "—"},
                { label: "Location", value: `${viewingFamily.location}, ${viewingFamily.subCounty || ""}, ${viewingFamily.county}` },
                { label: "Dependents", value: viewingFamily.numberOfDependents },
                { label: "Children", value: viewingFamily.numberOfChildren },
                { label: "Elderly", value: viewingFamily.numberOfElderly },
                { label: "Special Needs", value: viewingFamily.specialNeeds || "None" },
                { label: "Registered By", value: viewingFamily.registeredBy },
                { label: "Registration Date", value: viewingFamily.registrationDate },
                { label: "Status", value: viewingFamily.isActive ? "Active" : "Inactive" },
              ].map((field) => (
                <div key={field.label} className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-500">{field.label}</span>
                  <span className="text-sm font-semibold text-gray-900 text-right ml-4">{field.value}</span>
                </div>
              ))}
              {viewingFamily.notes && (
                <div className="pt-2">
                  <span className="text-sm text-gray-500">Notes</span>
                  <p className="text-sm text-gray-700 mt-1">{viewingFamily.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
