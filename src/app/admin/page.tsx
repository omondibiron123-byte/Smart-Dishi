import { db } from "@/db";
import { families, pickupCards, donors, distributions, projects, volunteers } from "@/db/schema";
import { sql } from "drizzle-orm";
import {
  Users,
  CreditCard,
  Building,
  Gift,
  TrendingUp,
  School,
  Heart,
  UserPlus,
} from "lucide-react";
import Link from "next/link";

async function getStats() {
  const familyCount = await db.select({ count: sql<number>`count(*)` }).from(families);
  const cardCount = await db.select({ count: sql<number>`count(*)` }).from(pickupCards);
  const donorCount = await db.select({ count: sql<number>`count(*)` }).from(donors);
  const distCount = await db.select({ count: sql<number>`count(*)` }).from(distributions);
  const projectCount = await db.select({ count: sql<number>`count(*)` }).from(projects);
  const volunteerCount = await db.select({ count: sql<number>`count(*)` }).from(volunteers);

  return {
    families: Number(familyCount[0]?.count ?? 0),
    cards: Number(cardCount[0]?.count ?? 0),
    donors: Number(donorCount[0]?.count ?? 0),
    distributions: Number(distCount[0]?.count ?? 0),
    projects: Number(projectCount[0]?.count ?? 0),
    volunteers: Number(volunteerCount[0]?.count ?? 0),
  };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const statCards = [
    {
      icon: Users,
      label: "Families Registered",
      value: stats.families,
      href: "/admin/families",
      color: "bg-brand-500",
      bg: "bg-brand-50",
    },
    {
      icon: CreditCard,
      label: "Pickup Cards Issued",
      value: stats.cards,
      href: "/admin/cards",
      color: "bg-blue-500",
      bg: "bg-blue-50",
    },
    {
      icon: Building,
      label: "Active Donors",
      value: stats.donors,
      href: "/admin/donors",
      color: "bg-warm-500",
      bg: "bg-warm-50",
    },
    {
      icon: Gift,
      label: "Total Distributions",
      value: stats.distributions,
      href: "/admin/distributions",
      color: "bg-purple-500",
      bg: "bg-purple-50",
    },
    {
      icon: School,
      label: "Active Projects",
      value: stats.projects,
      href: "/admin/projects",
      color: "bg-earth-500",
      bg: "bg-earth-50",
    },
    {
      icon: Heart,
      label: "Volunteers",
      value: stats.volunteers,
      href: "/admin/volunteers",
      color: "bg-pink-500",
      bg: "bg-pink-50",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back — here's your Smart Dishi overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${card.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <card.icon className={`w-6 h-6 ${card.color.replace("bg-", "text-")}`} />
              </div>
              <TrendingUp className="w-4 h-4 text-gray-300" />
            </div>
            <div className="text-3xl font-extrabold text-gray-900 mb-1">{card.value}</div>
            <div className="text-sm text-gray-500 font-medium">{card.label}</div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-10">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/admin/families?action=new"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-brand-300 hover:bg-brand-50 transition-colors"
          >
            <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <div className="font-semibold text-sm text-gray-900">Register Family</div>
              <div className="text-xs text-gray-500">Add a new beneficiary</div>
            </div>
          </Link>
          <Link
            href="/admin/distributions?action=new"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-warm-300 hover:bg-warm-50 transition-colors"
          >
            <div className="w-10 h-10 bg-warm-100 rounded-lg flex items-center justify-center">
              <Gift className="w-5 h-5 text-warm-600" />
            </div>
            <div>
              <div className="font-semibold text-sm text-gray-900">Record Distribution</div>
              <div className="text-xs text-gray-500">Log a food handout</div>
            </div>
          </Link>
          <Link
            href="/admin/sms"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="font-semibold text-sm text-gray-900">Send SMS</div>
              <div className="text-xs text-gray-500">Notify families</div>
            </div>
          </Link>
          <Link
            href="/admin/donors?action=new"
            className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-colors"
          >
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Building className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="font-semibold text-sm text-gray-900">Add Donor</div>
              <div className="text-xs text-gray-500">New partner onboarding</div>
            </div>
          </Link>
        </div>
      </div>

      {/* About Smart Dishi */}
      <div className="bg-gradient-to-r from-brand-600 to-brand-700 rounded-2xl p-8 text-white">
        <h2 className="text-xl font-bold mb-3">Smart Dishi Mission</h2>
        <p className="text-brand-100 leading-relaxed max-w-2xl">
          Bridging the food gap through technology and dignity. We register families, issue
          serialized pickup cards, and coordinate with food industries to ensure transparent
          food distribution. Beyond food, we build schools and vocational centers for community
          empowerment. Every action here is logged for full transparency and accountability.
        </p>
      </div>
    </div>
  );
}
