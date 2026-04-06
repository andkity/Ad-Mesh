"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  TrendingUp,
  DollarSign,
  Eye,
  MapPin,
  Calendar,
  BarChart3,
  ArrowUpRight,
  Activity,
  Clock,
  Filter,
  ChevronDown,
  Bell,
  Settings,
  Search,
} from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const revenueData = [
  { day: "Mon", amount: 1240 },
  { day: "Tue", amount: 1890 },
  { day: "Wed", amount: 2150 },
  { day: "Thu", amount: 1780 },
  { day: "Fri", amount: 2340 },
  { day: "Sat", amount: 3100 },
  { day: "Sun", amount: 2760 },
];

const recentBookings = [
  {
    id: "BK-4521",
    advertiser: "Nike India",
    screen: "Mall of India Atrium",
    duration: "7 days",
    revenue: "$2,380",
    status: "active",
  },
  {
    id: "BK-4520",
    advertiser: "Swiggy",
    screen: "Metro Station Hub",
    duration: "14 days",
    revenue: "$10,920",
    status: "active",
  },
  {
    id: "BK-4519",
    advertiser: "Amazon Prime",
    screen: "Airport Terminal 3",
    duration: "30 days",
    revenue: "$63,000",
    status: "active",
  },
  {
    id: "BK-4518",
    advertiser: "Coca-Cola",
    screen: "Times Square Digital",
    duration: "3 days",
    revenue: "$3,600",
    status: "completed",
  },
  {
    id: "BK-4517",
    advertiser: "Zomato",
    screen: "Café Connect Wall",
    duration: "7 days",
    revenue: "$315",
    status: "completed",
  },
];

const myScreens = [
  {
    name: "Mall of India Atrium",
    location: "Noida",
    status: "live",
    utilization: 87,
    todayRevenue: "$340",
    impressions: "29.6K",
  },
  {
    name: "Metro Station Hub",
    location: "Delhi",
    status: "live",
    utilization: 92,
    todayRevenue: "$780",
    impressions: "60.1K",
  },
  {
    name: "Airport Terminal 3",
    location: "Chennai",
    status: "live",
    utilization: 95,
    todayRevenue: "$2,100",
    impressions: "103K",
  },
  {
    name: "Café Connect Wall",
    location: "Mumbai",
    status: "maintenance",
    utilization: 0,
    todayRevenue: "$0",
    impressions: "0",
  },
];

export default function DashboardPage() {
  const maxRevenue = Math.max(...revenueData.map((d) => d.amount));

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-bg-secondary border-r border-border-subtle hidden lg:flex flex-col">
        <div className="p-6 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <Monitor className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            ScreenVault
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {[
            { icon: BarChart3, label: "Dashboard", active: true },
            { icon: Monitor, label: "My Screens", active: false },
            { icon: Calendar, label: "Bookings", active: false },
            { icon: TrendingUp, label: "Analytics", active: false },
            { icon: DollarSign, label: "Revenue", active: false },
            { icon: Activity, label: "Proof of Play", active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                item.active
                  ? "bg-accent/10 text-accent font-medium"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-card/50"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 m-3 rounded-xl border border-border-subtle bg-bg-card/50">
          <p className="text-xs text-text-muted mb-2">Screen Owner</p>
          <p className="text-sm font-medium">Ankit S.</p>
          <p className="text-xs text-text-muted">4 screens listed</p>
        </div>
      </aside>

      {/* Main */}
      <main className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-40 h-16 border-b border-border-subtle bg-bg-primary/80 backdrop-blur-xl flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold">Dashboard</h1>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-card border border-border-subtle">
              <Search className="w-3.5 h-3.5 text-text-muted" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-sm outline-none w-48 text-text-primary placeholder:text-text-muted"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-bg-card transition-colors">
              <Bell className="w-4 h-4 text-text-secondary" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent" />
            </button>
            <button className="p-2 rounded-lg hover:bg-bg-card transition-colors">
              <Settings className="w-4 h-4 text-text-secondary" />
            </button>
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-xs font-medium text-accent">
              AS
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Period Selector */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Welcome back, Ankit</h2>
              <p className="text-sm text-text-muted mt-1">
                Here&apos;s what&apos;s happening across your screens today.
              </p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-subtle bg-bg-card text-sm text-text-secondary hover:text-text-primary transition-colors">
              <Clock className="w-3.5 h-3.5" />
              Last 7 days
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Total Revenue",
                value: "$14,280",
                change: "+12.5%",
                icon: DollarSign,
                positive: true,
              },
              {
                label: "Active Bookings",
                value: "23",
                change: "+3",
                icon: Calendar,
                positive: true,
              },
              {
                label: "Total Impressions",
                value: "192.7K",
                change: "+8.2%",
                icon: Eye,
                positive: true,
              },
              {
                label: "Avg. Utilization",
                value: "91%",
                change: "-2.1%",
                icon: Activity,
                positive: false,
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={i}
                className="p-5 rounded-2xl border border-border-subtle bg-bg-card/50 card-hover"
              >
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className="w-4 h-4 text-text-muted" />
                  <span
                    className={`text-xs font-medium flex items-center gap-0.5 ${
                      stat.positive ? "text-success" : "text-danger"
                    }`}
                  >
                    <ArrowUpRight
                      className={`w-3 h-3 ${
                        !stat.positive ? "rotate-180" : ""
                      }`}
                    />
                    {stat.change}
                  </span>
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-text-muted mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Revenue Chart */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={5}
              className="lg:col-span-3 p-6 rounded-2xl border border-border-subtle bg-bg-card/50"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold">Revenue Overview</h3>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-subtle text-xs text-text-secondary hover:text-text-primary transition-colors">
                  <Filter className="w-3 h-3" />
                  Weekly
                </button>
              </div>
              <div className="flex items-end gap-3 h-48">
                {revenueData.map((d, i) => (
                  <div
                    key={d.day}
                    className="flex-1 flex flex-col items-center gap-2"
                  >
                    <span className="text-xs text-text-muted">
                      ${(d.amount / 1000).toFixed(1)}k
                    </span>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(d.amount / maxRevenue) * 140}px` }}
                      transition={{ delay: i * 0.05, duration: 0.6 }}
                      className="w-full rounded-lg bg-gradient-to-t from-accent/60 to-accent hover:from-accent-hover/60 hover:to-accent-hover transition-colors cursor-pointer"
                    />
                    <span className="text-xs text-text-muted">{d.day}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* My Screens */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={6}
              className="lg:col-span-2 p-6 rounded-2xl border border-border-subtle bg-bg-card/50"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold">My Screens</h3>
                <Link
                  href="/list-screen"
                  className="text-xs text-accent hover:text-accent-hover transition-colors"
                >
                  + Add
                </Link>
              </div>
              <div className="space-y-3">
                {myScreens.map((screen) => (
                  <div
                    key={screen.name}
                    className="p-3 rounded-xl border border-border-subtle/50 hover:border-border-default transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium truncate pr-2">
                        {screen.name}
                      </span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          screen.status === "live"
                            ? "bg-success/10 text-success"
                            : "bg-warning/10 text-warning"
                        }`}
                      >
                        {screen.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-text-muted">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {screen.location}
                      </span>
                      <span className="font-medium text-text-secondary">
                        {screen.todayRevenue}
                      </span>
                    </div>
                    {screen.status === "live" && (
                      <div className="mt-2">
                        <div className="flex items-center justify-between text-[10px] text-text-muted mb-1">
                          <span>Utilization</span>
                          <span>{screen.utilization}%</span>
                        </div>
                        <div className="h-1 rounded-full bg-bg-elevated overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${screen.utilization}%` }}
                            transition={{ duration: 0.8 }}
                            className="h-full rounded-full bg-accent"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Recent Bookings */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={7}
            className="p-6 rounded-2xl border border-border-subtle bg-bg-card/50"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold">Recent Bookings</h3>
              <button className="text-xs text-accent hover:text-accent-hover transition-colors">
                View all
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-text-muted text-xs border-b border-border-subtle">
                    <th className="text-left pb-3 font-medium">Booking ID</th>
                    <th className="text-left pb-3 font-medium">Advertiser</th>
                    <th className="text-left pb-3 font-medium hidden sm:table-cell">
                      Screen
                    </th>
                    <th className="text-left pb-3 font-medium hidden md:table-cell">
                      Duration
                    </th>
                    <th className="text-right pb-3 font-medium">Revenue</th>
                    <th className="text-right pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-b border-border-subtle/50 last:border-0 hover:bg-bg-elevated/30 transition-colors cursor-pointer"
                    >
                      <td className="py-3 font-mono text-xs text-text-muted">
                        {booking.id}
                      </td>
                      <td className="py-3 font-medium">{booking.advertiser}</td>
                      <td className="py-3 text-text-secondary hidden sm:table-cell">
                        {booking.screen}
                      </td>
                      <td className="py-3 text-text-muted hidden md:table-cell">
                        {booking.duration}
                      </td>
                      <td className="py-3 text-right font-semibold text-success">
                        {booking.revenue}
                      </td>
                      <td className="py-3 text-right">
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                            booking.status === "active"
                              ? "bg-success/10 text-success"
                              : "bg-text-muted/10 text-text-muted"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
