"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import {
  LayoutDashboard,
  Users,
  FileText,
  Shield,
  Settings,
  Search,
  Bell,
  Wallet,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  Lock,
  Clock,
  ChevronRight,
} from "lucide-react"

// Stats data
const stats = [
  {
    title: "Total Patients",
    value: "1,204",
    change: "+12.5%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Active Records",
    value: "8,421",
    change: "+8.2%",
    trend: "up",
    icon: FileText,
  },
  {
    title: "Verified Transactions",
    value: "24.5K",
    change: "+23.1%",
    trend: "up",
    icon: CheckCircle2,
  },
  {
    title: "Pending Access Requests",
    value: "17",
    change: "-5.4%",
    trend: "down",
    icon: Clock,
  },
]

// Recent medical blocks
const recentBlocks = [
  {
    hash: "0x4a7f...3A2d",
    doctor: "Dr. Sarah Chen",
    type: "Medical Record",
    status: "verified",
    time: "2 min ago",
  },
  {
    hash: "0x9b2e...8F1c",
    doctor: "Dr. James Wilson",
    type: "Lab Results",
    status: "encrypted",
    time: "5 min ago",
  },
  {
    hash: "0x3c8d...5E4b",
    doctor: "Dr. Maria Garcia",
    type: "Prescription",
    status: "verified",
    time: "12 min ago",
  },
  {
    hash: "0x7f1a...2D9e",
    doctor: "Dr. Michael Lee",
    type: "Access Request",
    status: "pending",
    time: "18 min ago",
  },
  {
    hash: "0x2e5b...7C3f",
    doctor: "Dr. Emily Brown",
    type: "Medical Record",
    status: "verified",
    time: "25 min ago",
  },
]

// Navigation items
const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "Patients", active: false },
  { icon: FileText, label: "My Records", active: false },
  { icon: Shield, label: "Access Control", active: false },
  { icon: Settings, label: "Settings", active: false },
]

export default function MedicalCentreDashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard")

  return (
    <div className="min-h-screen bg-slate-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800/50 border-r border-slate-700 flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <Image
              src="/images/gemini-generated-image-jfxmyljfxmyljfxm.png"
              alt="Vitalis Logo"
              width={36}
              height={36}
              className="rounded-lg"
            />
            <span className="text-xl font-bold text-white">Vitalis</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => setActiveNav(item.label)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    activeNav === item.label
                      ? "bg-sky-600 text-white"
                      : "text-slate-400 hover:bg-slate-700/50 hover:text-white"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sky-600 flex items-center justify-center text-white font-bold">
              DR
            </div>
            <div>
              <p className="text-white font-medium text-sm">Dr. Reynolds</p>
              <p className="text-slate-400 text-xs">Cardiologist</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 bg-slate-800/30 border-b border-slate-700 flex items-center justify-between px-6">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <Input
              placeholder="Search patients, records, transactions..."
              className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-sky-500"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-sky-500 rounded-full" />
            </button>
            <Button className="bg-sky-600 hover:bg-sky-700 text-white">
              <Wallet className="w-4 h-4 mr-2" />
              Connect Wallet
            </Button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 p-6 overflow-auto">
          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white mb-1">Welcome back, Dr. Reynolds</h1>
            <p className="text-slate-400">{"Here's what's happening with your patients today."}</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat) => (
              <div key={stat.title} className="bg-slate-800/50 rounded-xl border border-slate-700 p-5">
                <div className="flex items-start justify-between mb-3">
                  <p className="text-slate-400 text-sm">{stat.title}</p>
                  <stat.icon className="w-5 h-5 text-sky-400" />
                </div>
                <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
                <div className="flex items-center gap-1">
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-400" />
                  )}
                  <span className={stat.trend === "up" ? "text-emerald-400 text-sm" : "text-red-400 text-sm"}>
                    {stat.change}
                  </span>
                  <span className="text-slate-500 text-sm ml-1">vs last month</span>
                </div>
                {/* Mini chart placeholder */}
                <div className="mt-3 h-10 flex items-end gap-0.5">
                  {[40, 60, 45, 70, 55, 80, 65, 75, 85, 70].map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-sm ${stat.trend === "up" ? "bg-emerald-500/30" : "bg-red-500/30"}`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Network Activity Chart */}
            <div className="lg:col-span-2 bg-slate-800/50 rounded-xl border border-slate-700 p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white">Real-time Network Activity</h3>
                <p className="text-slate-400 text-sm">Blockchain transactions and record updates over 24 hours</p>
              </div>

              {/* Chart Area */}
              <div className="h-64 relative">
                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 bottom-8 w-10 flex flex-col justify-between text-xs text-slate-500">
                  <span>320</span>
                  <span>240</span>
                  <span>160</span>
                  <span>80</span>
                  <span>0</span>
                </div>

                {/* Chart Grid */}
                <div className="absolute left-12 right-0 top-0 bottom-8">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="absolute w-full border-t border-slate-700/50"
                      style={{ top: `${i * 25}%` }}
                    />
                  ))}

                  {/* SVG Chart */}
                  <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                    {/* Area fill */}
                    <defs>
                      <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0 160 Q 50 150 80 140 T 120 120 T 160 80 T 200 40 T 240 60 T 280 80 T 320 70 T 360 90 T 400 80 L 400 200 L 0 200 Z"
                      fill="url(#areaGradient)"
                    />
                    {/* Line */}
                    <path
                      d="M 0 160 Q 50 150 80 140 T 120 120 T 160 80 T 200 40 T 240 60 T 280 80 T 320 70 T 360 90 T 400 80"
                      fill="none"
                      stroke="#0ea5e9"
                      strokeWidth="2"
                    />
                    {/* Second line (cyan) */}
                    <path
                      d="M 0 180 Q 50 175 80 170 T 120 165 T 160 150 T 200 140 T 240 145 T 280 140 T 320 135 T 360 140 T 400 130"
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* X-axis labels */}
                <div className="absolute left-12 right-0 bottom-0 flex justify-between text-xs text-slate-500">
                  <span>00:00</span>
                  <span>04:00</span>
                  <span>08:00</span>
                  <span>12:00</span>
                  <span>16:00</span>
                  <span>20:00</span>
                  <span>24:00</span>
                </div>
              </div>
            </div>

            {/* Recent Medical Blocks */}
            <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white">Recent Medical Blocks</h3>
                <p className="text-slate-400 text-sm">Latest record updates on the blockchain</p>
              </div>

              <div className="space-y-3">
                {recentBlocks.map((block, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50 hover:bg-slate-900 transition-colors cursor-pointer"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sky-400 font-mono text-sm">{block.hash}</p>
                      <p className="text-white text-sm font-medium truncate">{block.doctor}</p>
                      <p className="text-slate-500 text-xs">{block.type}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          block.status === "verified"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : block.status === "encrypted"
                              ? "bg-sky-500/20 text-sky-400"
                              : "bg-amber-500/20 text-amber-400"
                        }`}
                      >
                        {block.status === "verified" && <CheckCircle2 className="w-3 h-3" />}
                        {block.status === "encrypted" && <Lock className="w-3 h-3" />}
                        {block.status === "pending" && <Clock className="w-3 h-3" />}
                        {block.status.charAt(0).toUpperCase() + block.status.slice(1)}
                      </span>
                      <span className="text-slate-500 text-xs">{block.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="ghost" className="w-full mt-4 text-slate-400 hover:text-white hover:bg-slate-700">
                View All Transactions
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
