import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Gift,
  Building,
  School,
  MessageSquare,
  Heart,
  LogOut,
  UtensilsCrossed,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Smart Dishi — Admin Dashboard",
  description: "Manage families, pickup cards, distributions, donors, and community projects.",
};

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
  { icon: Users, label: "Families", href: "/admin/families" },
  { icon: CreditCard, label: "Pickup Cards", href: "/admin/cards" },
  { icon: Gift, label: "Distributions", href: "/admin/distributions" },
  { icon: Building, label: "Donors", href: "/admin/donors" },
  { icon: MessageSquare, label: "SMS", href: "/admin/sms" },
  { icon: School, label: "Projects", href: "/admin/projects" },
  { icon: Heart, label: "Volunteers", href: "/admin/volunteers" },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col fixed left-0 top-0 bottom-0 z-40">
        {/* Logo */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-brand-800">Smart</span>
              <span className="text-lg font-bold text-warm-600"> Dishi</span>
            </div>
          </div>
          <div className="text-xs text-gray-400 mt-1">Admin Dashboard</div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-brand-50 hover:text-brand-700 transition-colors font-medium text-sm"
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Back to Site */}
        <div className="p-4 border-t border-gray-100">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors font-medium text-sm"
          >
            <LogOut className="w-5 h-5" />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 min-w-0">
        <div className="p-6 sm:p-8">{children}</div>
      </main>
    </div>
  );
}
