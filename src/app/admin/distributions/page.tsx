"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Search, X, CheckCircle, AlertCircle, Gift, Trash2 } from "lucide-react";

interface Distribution {
  id: number;
  cardNumber: string;
  familyId: number;
  distributionDate: string;
  itemsDistributed: string;
  quantity: number;
  distributedBy: string;
  distributionPoint: string;
  notes: string | null;
  createdAt: string;
}

interface Card {
  id: number;
  cardNumber: string;
  familyId: number;
  isActive: boolean;
}

interface Family {
  id: number;
  familyName: string;
  headOfFamily: string;
}

export default function DistributionsPage() {
  const [distributions, setDistributions] = useState<Distribution[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [families, setFamilies] = useState<Family[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [formData, setFormData] = useState({
    cardNumber: "",
    itemsDistributed: "",
    quantity: 1,
    distributedBy: "",
    distributionPoint: "",
    notes: "",
  });

  const fetchData = useCallback(async () => {
    try {
      const [distRes, cardsRes, famRes] = await Promise.all([
        fetch("/api/distributions"),
        fetch("/api/cards"),
        fetch("/api/families"),
      ]);
      const distData = await distRes.json();
      const cardsData = await cardsRes.json();
      const famData = await famRes.json();
      if (distData.success) setDistributions(distData.data);
      if (cardsData.success) setCards(cardsData.data);
      if (famData.success) setFamilies(famData.data);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const selectedCard = cards.find((c) => c.cardNumber === formData.cardNumber);
    if (!selectedCard) {
      setMessage({ type: "error", text: "Invalid card number" });
      return;
    }
    try {
      const res = await fetch("/api/distributions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          familyId: selectedCard.familyId,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Distribution recorded successfully" });
        setFormData({ cardNumber: "", itemsDistributed: "", quantity: 1, distributedBy: "", distributionPoint: "", notes: "" });
        setShowForm(false);
        fetchData();
      } else {
        setMessage({ type: "error", text: data.error || "An error occurred" });
      }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this distribution record?")) return;
    try {
      const res = await fetch(`/api/distributions?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Distribution record deleted" });
        fetchData();
      }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    }
  };

  const filtered = distributions.filter(
    (d) =>
      d.cardNumber.toLowerCase().includes(search.toLowerCase()) ||
      d.distributedBy.toLowerCase().includes(search.toLowerCase()) ||
      d.distributionPoint.toLowerCase().includes(search.toLowerCase()) ||
      d.itemsDistributed.toLowerCase().includes(search.toLowerCase())
  );

  const getFamilyName = (familyId: number) => {
    const f = families.find((f) => f.id === familyId);
    return f ? f.headOfFamily : "Unknown";
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Distributions</h1>
          <p className="text-gray-500 mt-1">Track food distribution to families</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 bg-warm-500 text-white px-5 py-3 rounded-xl hover:bg-warm-600 transition-colors font-semibold"
        >
          <Plus className="w-5 h-5" />
          Record Distribution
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
        <input
          type="text"
          placeholder="Search distributions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-500 focus:border-transparent"
        />
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center text-gray-400">Loading distributions...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center">
          <Gift className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">No distributions recorded</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Card #</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Family</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Items</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Qty</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Distributed By</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Point</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">{d.cardNumber}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{getFamilyName(d.familyId)}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{d.itemsDistributed}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{d.quantity}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{d.distributedBy}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{d.distributionPoint}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{new Date(d.distributionDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => handleDelete(d.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Distribution Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Record Distribution</h2>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Card Number *</label>
                <select required value={formData.cardNumber} onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-500">
                  <option value="">Select a card...</option>
                  {cards.filter((c) => c.isActive).map((c) => (
                    <option key={c.id} value={c.cardNumber}>{c.cardNumber}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Items Distributed *</label>
                <input required value={formData.itemsDistributed} onChange={(e) => setFormData({ ...formData, itemsDistributed: e.target.value })} placeholder="e.g., Maize flour, Beans, Cooking oil" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-500" />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Quantity *</label>
                  <input type="number" required min={1} value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Distribution Point *</label>
                  <input required value={formData.distributionPoint} onChange={(e) => setFormData({ ...formData, distributionPoint: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Distributed By *</label>
                <input required value={formData.distributedBy} onChange={(e) => setFormData({ ...formData, distributedBy: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Notes</label>
                <textarea value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} rows={2} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-500" />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold">
                  Cancel
                </button>
                <button type="submit" className="px-6 py-2.5 bg-warm-500 text-white rounded-xl hover:bg-warm-600 transition-colors font-semibold">
                  Record Distribution
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
