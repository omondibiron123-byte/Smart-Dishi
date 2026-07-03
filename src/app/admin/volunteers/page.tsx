"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Search, Edit2, Trash2, X, CheckCircle, AlertCircle, Heart } from "lucide-react";

interface Volunteer {
  id: number;
  fullName: string;
  email: string | null;
  phoneNumber: string;
  role: string;
  location: string | null;
  isActive: boolean;
  joinedDate: string;
  notes: string | null;
  createdAt: string;
}

export default function VolunteersPage() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingVolunteer, setEditingVolunteer] = useState<Volunteer | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    role: "field_officer",
    location: "",
    notes: "",
  });

  const fetchVolunteers = useCallback(async () => {
    try {
      const res = await fetch("/api/volunteers");
      const data = await res.json();
      if (data.success) setVolunteers(data.data);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVolunteers();
  }, [fetchVolunteers]);

  const resetForm = () => {
    setFormData({ fullName: "", email: "", phoneNumber: "", role: "field_officer", location: "", notes: "" });
    setEditingVolunteer(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingVolunteer ? `/api/volunteers?id=${editingVolunteer.id}` : "/api/volunteers";
      const method = editingVolunteer ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: editingVolunteer ? "Volunteer updated" : "Volunteer added" });
        resetForm();
        fetchVolunteers();
      } else {
        setMessage({ type: "error", text: data.error || "Error" });
      }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Deactivate this volunteer?")) return;
    try {
      const res = await fetch(`/api/volunteers?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) { setMessage({ type: "success", text: "Volunteer deactivated" }); fetchVolunteers(); }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    }
  };

  const handleEdit = (v: Volunteer) => {
    setEditingVolunteer(v);
    setFormData({ fullName: v.fullName, email: v.email || "", phoneNumber: v.phoneNumber, role: v.role, location: v.location || "", notes: v.notes || "" });
    setShowForm(true);
  };

  const filtered = volunteers.filter((v) => v.fullName.toLowerCase().includes(search.toLowerCase()) || v.role.toLowerCase().includes(search.toLowerCase()));

  const roleColors: Record<string, string> = {
    field_officer: "bg-blue-100 text-blue-700",
    distributor: "bg-green-100 text-green-700",
    coordinator: "bg-purple-100 text-purple-700",
    teacher: "bg-warm-100 text-warm-700",
    community_leader: "bg-earth-100 text-earth-700",
    other: "bg-gray-100 text-gray-700",
  };

  const roleLabels: Record<string, string> = {
    field_officer: "Field Officer",
    distributor: "Distributor",
    coordinator: "Coordinator",
    teacher: "Teacher",
    community_leader: "Community Leader",
    other: "Other",
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Volunteers</h1>
          <p className="text-gray-500 mt-1">Manage volunteers and team members</p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="inline-flex items-center gap-2 bg-pink-600 text-white px-5 py-3 rounded-xl hover:bg-pink-700 transition-colors font-semibold">
          <Plus className="w-5 h-5" /> Add Volunteer
        </button>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {message.type === "success" ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span className="font-medium">{message.text}</span>
          <button onClick={() => setMessage(null)} className="ml-auto"><X className="w-4 h-4" /></button>
        </div>
      )}

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input type="text" placeholder="Search volunteers..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center text-gray-400">Loading volunteers...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center">
          <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">No volunteers yet</p>
          <p className="text-gray-400 text-sm mt-1">Add your first volunteer to the team</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Name</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Role</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Contact</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Location</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Joined</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((v) => (
                  <tr key={v.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-900">{v.fullName}</td>
                    <td className="px-6 py-4"><span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${roleColors[v.role] || roleColors.other}`}>{roleLabels[v.role] || v.role}</span></td>
                    <td className="px-6 py-4 text-sm text-gray-600">{v.phoneNumber}{v.email ? <br /> : ""}{v.email}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{v.location || "—"}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{v.joinedDate}</td>
                    <td className="px-6 py-4"><span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${v.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{v.isActive ? "Active" : "Inactive"}</span></td>
                    <td className="px-6 py-4"><div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleEdit(v)} className="p-2 hover:bg-warm-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4 text-gray-400 hover:text-warm-600" /></button>
                      <button onClick={() => handleDelete(v.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" /></button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Volunteer Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">{editingVolunteer ? "Edit Volunteer" : "Add Volunteer"}</h2>
              <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                <input required value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone *</label>
                  <input required value={formData.phoneNumber} onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Role *</label>
                  <select required value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500">
                    <option value="field_officer">Field Officer</option>
                    <option value="distributor">Distributor</option>
                    <option value="coordinator">Coordinator</option>
                    <option value="teacher">Teacher</option>
                    <option value="community_leader">Community Leader</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
                  <input value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Notes</label>
                <textarea value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} rows={3} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={resetForm} className="px-6 py-2.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-pink-600 text-white rounded-xl hover:bg-pink-700 transition-colors font-semibold">{editingVolunteer ? "Update" : "Add Volunteer"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
