"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Search, Edit2, Trash2, X, CheckCircle, AlertCircle, School, TrendingUp } from "lucide-react";

interface Project {
  id: number;
  projectName: string;
  projectType: string;
  location: string;
  county: string | null;
  description: string;
  budget: string;
  raisedAmount: string;
  targetBeneficiaries: number | null;
  status: string;
  startDate: string | null;
  expectedCompletion: string | null;
  imageUrl: string | null;
  createdAt: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [formData, setFormData] = useState({
    projectName: "",
    projectType: "school",
    location: "",
    county: "",
    description: "",
    budget: "",
    raisedAmount: "",
    targetBeneficiaries: "",
    status: "planning",
    startDate: "",
    expectedCompletion: "",
  });

  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      if (data.success) setProjects(data.data);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const resetForm = () => {
    setFormData({ projectName: "", projectType: "school", location: "", county: "", description: "", budget: "", raisedAmount: "", targetBeneficiaries: "", status: "planning", startDate: "", expectedCompletion: "" });
    setEditingProject(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingProject ? `/api/projects?id=${editingProject.id}` : "/api/projects";
      const method = editingProject ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: editingProject ? "Project updated" : "Project created" });
        resetForm();
        fetchProjects();
      } else {
        setMessage({ type: "error", text: data.error || "Error" });
      }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this project?")) return;
    try {
      const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) { setMessage({ type: "success", text: "Project deleted" }); fetchProjects(); }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    }
  };

  const handleEdit = (p: Project) => {
    setEditingProject(p);
    setFormData({
      projectName: p.projectName,
      projectType: p.projectType,
      location: p.location,
      county: p.county || "",
      description: p.description,
      budget: p.budget,
      raisedAmount: p.raisedAmount,
      targetBeneficiaries: p.targetBeneficiaries?.toString() || "",
      status: p.status,
      startDate: p.startDate || "",
      expectedCompletion: p.expectedCompletion || "",
    });
    setShowForm(true);
  };

  const filtered = projects.filter((p) => p.projectName.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()));

  const getStatusColor = (status: string) => {
    switch (status) {
      case "planning": return "bg-yellow-100 text-yellow-700";
      case "ongoing": return "bg-blue-100 text-blue-700";
      case "completed": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getTypeIcon = (type: string) => {
    if (type === "school") return "🏫";
    if (type === "vocational_center") return "🔧";
    return "🏘️";
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Community Projects</h1>
          <p className="text-gray-500 mt-1">Manage school construction, vocational centers & more</p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="inline-flex items-center gap-2 bg-earth-600 text-white px-5 py-3 rounded-xl hover:bg-earth-700 transition-colors font-semibold">
          <Plus className="w-5 h-5" /> New Project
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
        <input type="text" placeholder="Search projects..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500 focus:border-transparent" />
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center text-gray-400">Loading projects...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center">
          <School className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">No projects yet</p>
          <p className="text-gray-400 text-sm mt-1">Create your first community project</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((p) => {
            const budgetNum = parseFloat(p.budget);
            const raisedNum = parseFloat(p.raisedAmount);
            const progress = budgetNum > 0 ? Math.min((raisedNum / budgetNum) * 100, 100) : 0;
            return (
              <div key={p.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-2xl">{getTypeIcon(p.projectType)}</span>
                      <h3 className="text-lg font-bold text-gray-900 mt-1">{p.projectName}</h3>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(p.status)}`}>{p.status}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{p.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span>📍 {p.location}{p.county ? `, ${p.county}` : ""}</span>
                    {p.targetBeneficiaries && <span>👥 {p.targetBeneficiaries} beneficiaries</span>}
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">Fundraising Progress</span>
                      <span className="font-semibold text-gray-900">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div className="bg-earth-500 rounded-full h-2.5 transition-all" style={{ width: `${progress}%` }} />
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>Raised: KES {raisedNum.toLocaleString()}</span>
                      <span>Target: KES {budgetNum.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-3">
                      {p.startDate && <span className="text-xs text-gray-500">Started: {p.startDate}</span>}
                      {p.expectedCompletion && <span className="text-xs text-gray-500">Target: {p.expectedCompletion}</span>}
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleEdit(p)} className="p-2 hover:bg-warm-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4 text-gray-400 hover:text-warm-600" /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" /></button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Project Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl my-8 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">{editingProject ? "Edit Project" : "Create Project"}</h2>
              <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Project Name *</label>
                  <input required value={formData.projectName} onChange={(e) => setFormData({ ...formData, projectName: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Project Type *</label>
                  <select required value={formData.projectType} onChange={(e) => setFormData({ ...formData, projectType: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500">
                    <option value="school">School</option>
                    <option value="vocational_center">Vocational Center</option>
                    <option value="community">Community Project</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location *</label>
                  <input required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">County</label>
                  <input value={formData.county} onChange={(e) => setFormData({ ...formData, county: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Budget (KES)</label>
                  <input type="number" value={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Raised Amount (KES)</label>
                  <input type="number" value={formData.raisedAmount} onChange={(e) => setFormData({ ...formData, raisedAmount: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Target Beneficiaries</label>
                  <input type="number" value={formData.targetBeneficiaries} onChange={(e) => setFormData({ ...formData, targetBeneficiaries: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
                  <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500">
                    <option value="planning">Planning</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Start Date</label>
                  <input type="date" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Expected Completion</label>
                  <input type="date" value={formData.expectedCompletion} onChange={(e) => setFormData({ ...formData, expectedCompletion: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description *</label>
                <textarea required value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-earth-500" />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={resetForm} className="px-6 py-2.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-earth-600 text-white rounded-xl hover:bg-earth-700 transition-colors font-semibold">{editingProject ? "Update" : "Create"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
