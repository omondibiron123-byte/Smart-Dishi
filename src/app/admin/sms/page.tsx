"use client";

import { useState, useEffect, useCallback } from "react";
import { Send, Search, X, CheckCircle, AlertCircle, MessageSquare, Users } from "lucide-react";

interface Family {
  id: number;
  familyName: string;
  headOfFamily: string;
  phoneNumber: string;
  location: string;
}

interface SmsMessage {
  id: number;
  phoneNumber: string;
  message: string;
  status: string;
  sentAt: string | null;
  createdAt: string;
}

export default function SmsPage() {
  const [messages, setMessages] = useState<SmsMessage[]>([]);
  const [families, setFamilies] = useState<Family[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [formData, setFormData] = useState({
    recipientType: "all" as "all" | "location" | "individual",
    phoneNumber: "",
    location: "",
    messageText: "",
  });

  const fetchData = useCallback(async () => {
    try {
      const [smsRes, famRes] = await Promise.all([fetch("/api/sms"), fetch("/api/families")]);
      const smsData = await smsRes.json();
      const famData = await famRes.json();
      if (smsData.success) setMessages(smsData.data);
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

  const getRecipients = (): string[] => {
    if (formData.recipientType === "all") return families.map((f) => f.phoneNumber);
    if (formData.recipientType === "location") return families.filter((f) => f.location.toLowerCase() === formData.location.toLowerCase()).map((f) => f.phoneNumber);
    if (formData.recipientType === "individual") return [formData.phoneNumber];
    return [];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const recipients = getRecipients();
    if (recipients.length === 0) {
      setMessage({ type: "error", text: "No recipients found for the selected criteria" });
      return;
    }
    try {
      const res = await fetch("/api/sms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipients, message: formData.messageText }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: `SMS queued for ${data.sent} recipients` });
        setFormData({ recipientType: "all", phoneNumber: "", location: "", messageText: "" });
        fetchData();
      } else {
        setMessage({ type: "error", text: data.error || "Error" });
      }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    }
  };

  const uniqueLocations = [...new Set(families.map((f) => f.location))].sort();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">SMS Broadcast</h1>
        <p className="text-gray-500 mt-1">Send notifications to families and beneficiaries</p>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {message.type === "success" ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span className="font-medium">{message.text}</span>
          <button onClick={() => setMessage(null)} className="ml-auto"><X className="w-4 h-4" /></button>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Compose */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-brand-600" />
              Compose SMS
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Recipients</label>
                <select value={formData.recipientType} onChange={(e) => setFormData({ ...formData, recipientType: e.target.value as any })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500">
                  <option value="all">All Families ({families.length})</option>
                  <option value="location">By Location</option>
                  <option value="individual">Individual Phone</option>
                </select>
              </div>

              {formData.recipientType === "location" && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
                  <select value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500">
                    <option value="">Select location...</option>
                    {uniqueLocations.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
                  </select>
                  {formData.location && <p className="text-xs text-gray-500 mt-1">{families.filter((f) => f.location === formData.location).length} families in this location</p>}
                </div>
              )}

              {formData.recipientType === "individual" && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                  <input value={formData.phoneNumber} onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })} placeholder="+254..." className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                <textarea required value={formData.messageText} onChange={(e) => setFormData({ ...formData, messageText: e.target.value })} rows={5} placeholder="Type your message here..." className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500" />
                <p className="text-xs text-gray-400 mt-1">{formData.messageText.length} characters (1 SMS = 160 chars)</p>
              </div>

              <div className="bg-brand-50 rounded-xl p-3">
                <div className="flex items-center gap-2 text-sm text-brand-700">
                  <Users className="w-4 h-4" />
                  <span>Will send to <strong>{getRecipients().length}</strong> recipients</span>
                </div>
              </div>

              <button type="submit" className="w-full flex items-center justify-center gap-2 bg-brand-600 text-white py-3 rounded-xl hover:bg-brand-700 transition-colors font-semibold">
                <Send className="w-5 h-5" />
                Send SMS
              </button>
            </form>
          </div>
        </div>

        {/* History */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Message History</h2>
          {loading ? (
            <div className="bg-white rounded-2xl p-12 text-center text-gray-400">Loading messages...</div>
          ) : messages.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center">
              <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">No messages sent yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.slice().reverse().map((msg) => (
                <div key={msg.id} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${msg.status === "sent" ? "bg-green-100 text-green-700" : msg.status === "failed" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                        {msg.status === "sent" ? "✓" : msg.status === "failed" ? "✗" : "⏳"} {msg.status}
                      </span>
                      <span className="text-sm text-gray-500">{new Date(msg.createdAt).toLocaleString()}</span>
                    </div>
                    <span className="text-sm font-mono text-gray-600">{msg.phoneNumber}</span>
                  </div>
                  <p className="text-gray-700 text-sm">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
