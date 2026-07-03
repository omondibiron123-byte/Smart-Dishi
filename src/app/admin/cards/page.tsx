"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Search, X, CheckCircle, AlertCircle, QrCode, Trash2, CreditCard } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface Family {
  id: number;
  familyName: string;
  headOfFamily: string;
  numberOfDependents: number;
}

interface Card {
  id: number;
  cardNumber: string;
  familyId: number;
  qrCode: string | null;
  issueDate: string;
  expiryDate: string | null;
  isActive: boolean;
  timesUsed: number;
  lastUsed: string | null;
  createdAt: string;
  updatedAt: string;
  family?: Family;
}

export default function CardsPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [families, setFamilies] = useState<Family[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [formData, setFormData] = useState({ familyId: "", expiryDate: "" });

  const fetchData = useCallback(async () => {
    try {
      const [cardsRes, familiesRes] = await Promise.all([
        fetch("/api/cards"),
        fetch("/api/families"),
      ]);
      const cardsData = await cardsRes.json();
      const familiesData = await familiesRes.json();
      if (cardsData.success) setCards(cardsData.data);
      if (familiesData.success) setFamilies(familiesData.data);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const generateCardNumber = () => {
    const year = new Date().getFullYear();
    const seq = String(cards.length + 1).padStart(4, "0");
    return `SD-${year}-${seq}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cardNumber = generateCardNumber();
    const qrCode = `${cardNumber}`;
    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cardNumber,
          familyId: parseInt(formData.familyId),
          qrCode,
          expiryDate: formData.expiryDate || null,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: `Card ${cardNumber} issued successfully` });
        setFormData({ familyId: "", expiryDate: "" });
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
    if (!confirm("Deactivate this card?")) return;
    try {
      const res = await fetch(`/api/cards?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Card deactivated" });
        fetchData();
      }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    }
  };

  const filtered = cards.filter((c) => c.cardNumber.toLowerCase().includes(search.toLowerCase()));

  const getFamilyName = (familyId: number) => {
    const family = families.find((f) => f.id === familyId);
    return family ? `${family.headOfFamily} (${family.familyName})` : "Unknown";
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Pickup Cards</h1>
          <p className="text-gray-500 mt-1">Manage serialized family pickup cards</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 bg-brand-600 text-white px-5 py-3 rounded-xl hover:bg-brand-700 transition-colors font-semibold"
        >
          <Plus className="w-5 h-5" />
          Issue New Card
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
          placeholder="Search by card number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
        />
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center text-gray-400">Loading cards...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center">
          <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">No cards found</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((card) => (
            <div key={card.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="bg-gradient-to-r from-brand-600 to-brand-700 p-5 text-white">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium opacity-80">SMART DISHI</span>
                  <span className="text-xs bg-white/20 px-2.5 py-1 rounded-full">FOOD CARD</span>
                </div>
                <div className="font-mono text-xl font-bold tracking-wider">{card.cardNumber}</div>
              </div>
              <div className="p-5">
                <div className="text-sm text-gray-600 mb-1">Assigned to</div>
                <div className="font-semibold text-gray-900 mb-4">{getFamilyName(card.familyId)}</div>
                <div className="flex items-center justify-center mb-4">
                  <QRCodeSVG value={card.cardNumber} size={100} level="M" />
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <span>Issued: {card.issueDate}</span>
                  <span>Used: {card.timesUsed}×</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${card.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {card.isActive ? "Active" : "Inactive"}
                  </span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setSelectedCard(card)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View QR">
                      <QrCode className="w-4 h-4 text-gray-400" />
                    </button>
                    <button onClick={() => handleDelete(card.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Deactivate">
                      <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Issue Card Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Issue New Pickup Card</h2>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Select Family *</label>
                <select required value={formData.familyId} onChange={(e) => setFormData({ ...formData, familyId: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500">
                  <option value="">Choose a family...</option>
                  {families.map((f) => (
                    <option key={f.id} value={f.id}>{f.headOfFamily} — {f.familyName} (ID: {f.id})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Expiry Date (optional)</label>
                <input type="date" value={formData.expiryDate} onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <div className="bg-brand-50 rounded-xl p-4">
                <p className="text-sm text-brand-700">
                  Card number will be auto-generated: <strong>{generateCardNumber()}</strong>
                </p>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold">
                  Cancel
                </button>
                <button type="submit" className="px-6 py-2.5 bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition-colors font-semibold">
                  Issue Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QR View Modal */}
      {selectedCard && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-sm my-8 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Card QR Code</h2>
              <button onClick={() => setSelectedCard(null)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <div className="p-8 text-center">
              <div className="bg-gradient-to-r from-brand-600 to-brand-700 rounded-xl p-4 text-white mb-6">
                <div className="text-sm opacity-80 mb-1">SMART DISHI PICKUP CARD</div>
                <div className="font-mono text-2xl font-bold tracking-wider">{selectedCard.cardNumber}</div>
              </div>
              <div className="flex justify-center mb-4">
                <QRCodeSVG value={selectedCard.cardNumber} size={200} level="H" />
              </div>
              <p className="text-sm text-gray-500">{getFamilyName(selectedCard.familyId)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
