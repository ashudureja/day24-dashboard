import React, { useEffect, useState } from "react";
import {
  motion,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import {
  LayoutGrid,
  ShoppingBag,
  Users,
  Settings,
  Bell,
  Search,
  ChevronDown,
  Plus,
  Upload,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  MessageCircle,
  Mic,
  Image as ImageIcon,
  CheckCircle2,
  XCircle,
  RefreshCcw,
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import Sidebar from "./Sidebar";
import TableX from "./Table";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const AnimatedCounter = ({ value, prefix = "", suffix = "", decimals = 0 }) => {
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 22 });
  const display = useTransform(
    spring,
    (current) =>
      `${prefix}${current.toFixed(decimals).toLocaleString()}${suffix}`,
  );

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span>{display}</motion.span>;
};

// --- Component: Reveal Wrapper (Blur + Slide + Fade) ---
const Reveal = ({ children, delay = 0, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);


const Reveal2 = ({ children, delay = 0, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, filter: "blur(20px)" }}
    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    viewport={{once:true}}
    className={className}
  >
    {children}
  </motion.div>
);
// --- Mock Data ---
const REVENUE_DATA = [
  { name: "Jan", current: 40000, previous: 24000 },
  { name: "Feb", current: 80000, previous: 38000 },
  { name: "Mar", current: 75000, previous: 98000 },
  { name: "Apr", current: 110000, previous: 39000 },
  { name: "May", current: 90000, previous: 48000 },
  { name: "Jun", current: 105000, previous: 68000 },
  { name: "Jul", current: 150000, previous: 80000 },
  { name: "Aug", current: 140000, previous: 110000 },
  { name: "Sep", current: 165000, previous: 120000 },
  { name: "Oct", current: 155000, previous: 130000 },
  { name: "Nov", current: 180000, previous: 140000 },
  { name: "Dec", current: 190000, previous: 150000 },
];

const SALES_VOLUME_DATA = [
  { name: "Jan", volume: 450 },
  { name: "Feb", volume: 520 },
  { name: "Mar", volume: 380 },
  { name: "Apr", volume: 740 },
  { name: "May", volume: 610 },
  { name: "Jun", volume: 800 },
  { name: "Jul", volume: 550 },
  { name: "Aug", volume: 920 },
  { name: "Sep", volume: 480 },
  { name: "Oct", volume: 1050 },
  { name: "Nov", volume: 600 },
  { name: "Dec", volume: 750 },
];

const ORDERS = [
  {
    id: "ORD-2741",
    customer: "Aiko Tanaka",
    product: "SmartFit Watch X",
    qty: 2,
    date: "Aug 1, 2025",
    amount: 129.0,
    status: "Paid",
  },
  {
    id: "ORD-2742",
    customer: "Liam Chen",
    product: "VisionFrame Glasses",
    qty: 4,
    date: "Aug 1, 2025",
    amount: 129.0,
    status: "Unpaid",
  },
  {
    id: "ORD-2743",
    customer: "Sarah Nduka",
    product: "AirPro Earbuds",
    qty: 1,
    date: "Jul 31, 2025",
    amount: 129.0,
    status: "Refunded",
  },
  {
    id: "ORD-2744",
    customer: "Oscar Delgado",
    product: "SmartFit Watch X",
    qty: 3,
    date: "Jul 30, 2025",
    amount: 129.0,
    status: "Paid",
  },
  {
    id: "ORD-2745",
    customer: "Clara Johnson",
    product: "AirPro Earbuds",
    qty: 2,
    date: "Jul 29, 2025",
    amount: 129.0,
    status: "Unpaid",
  },
];

// --- Sub-Components ---

const StatusBadge = ({ status }) => {
  const styles = {
    Paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Unpaid: "bg-amber-50 text-amber-700 border-amber-200",
    Refunded: "bg-rose-50 text-rose-700 border-rose-200",
  };
  const icons = {
    Paid: CheckCircle2,
    Unpaid: XCircle,
    Refunded: RefreshCcw,
  };
  const Icon = icons[status];

  return (
    <div
      className={cn(
        "flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium w-fit",
        styles[status],
      )}
    >
      <Icon size={12} />
      {status}
    </div>
  );
};


const SPRING_CONFIG = { type: "spring", stiffness: 100, damping: 15 };

const AIAssistant = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ ...SPRING_CONFIG, delay: 1.2 }}
      className="fixed bottom-10 right-10 z-50"
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-2xl p-7 shadow-2xl w-96 border border-slate-700/50 overflow-hidden"
      >
        {/* Ambient glow effect */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <div className="flex items-start gap-4 mb-6">
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(6, 182, 212, 0.3)',
                  '0 0 40px rgba(6, 182, 212, 0.5)',
                  '0 0 20px rgba(6, 182, 212, 0.3)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg"
            >
              <Zap className="w-6 h-6 text-white" />
            </motion.div>
            
            <div className="flex-1">
              <h4 className="text-white font-light text-lg mb-1" style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}>
                How can I help you grow
              </h4>
              <p className="text-slate-400 text-sm tracking-wide">your sales today?</p>
            </div>
          </div>

          <div className="space-y-2.5 mb-6">
            <motion.button
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              className="w-full text-left px-4 py-3 text-slate-100 text-sm rounded-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 transition-all border border-slate-700/50"
            >
              <span className="mr-2">💡</span>
              What's driving revenue this month?
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              className="w-full text-left px-4 py-3 text-slate-100 text-sm rounded-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 transition-all border border-slate-700/50"
            >
              <span className="mr-2">📊</span>
              Analyze customer retention trends
            </motion.button>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="pt-5 border-t border-slate-700/50"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Ask me anything..."
                className="w-full px-4 py-3 bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-cyan-600 rounded-lg hover:bg-cyan-700 transition-colors"
              >
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};


export default function Dashboard() {
  return (
    <div className="flex h-screen font-[para] bg-slate-50 selection:bg-cyan-100 selection:text-cyan-900 overflow-hidden">
      
      {/* --- Sidebar --- */}
      <Sidebar />

      {/* --- Main Content --- */}
      <main className="flex-1 overflow-y-auto p-4 px-6 relative">
        {/* Header */}
        <Reveal className="flex justify-between items-center mb-8">
          <div>
            <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
              <span>Dashboard</span> <span className="text-slate-300">/</span>
            </div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">
                Welcome Back, Ali!
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-cyan-600 transition-colors" />
              <input
                type="text"
                placeholder="Search everything..."
                className="pl-10 pr-4 py-2.5 bg-white shadow-border rounded-xl text-sm w-64 focus:outline-none transition-all  border border-slate-200"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 shadow-border px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200">
                ⌘ K
              </span>
            </div>

            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-border cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="w-6 h-6 rounded-md bg-slate-900">
                <img
                  src="https://png.pngtree.com/png-vector/20240124/ourmid/pngtree-jellyfish-in-the-blue-sea-png-image_11487849.png"
                  className="h-full w-full object-cover"
                ></img>
              </div>
              <span className="text-sm text-slate-700">Linestore</span>
              <ChevronDown size={14} className="text-slate-400" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex justify-between items-center mb-8">
          <div className="text-slate-500 text-sm font-medium">
            Monday, Aug 01, 2025
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white shadow-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors border border-slate-200">
              <span>Aug 1 – 31, 2025</span>
              <ChevronDown size={14} />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white shadow-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors border border-slate-200">
              <Upload size={14} /> Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white rounded-lg text-sm font-medium shadow-lg hover:shadow-xl transition-all">
              <Plus size={16} /> Add New
            </button>
          </div>
        </Reveal>

        {/* --- KPI Cards --- */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {/* Card 1: Revenue */}
          <Reveal
            delay={0.2}
            className="bg-white p-5 flex flex-col justify-between rounded-lg border border-slate-200 relative "
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-slate-900 text-sm font-semibold">
                Total Revenue
              </h3>
              <div className="w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center text-[10px] text-slate-500">
                i
              </div>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-2xl font-bold text-slate-900 mb-1">
                  <AnimatedCounter value={98450} prefix="$" />
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium text-emerald-600 bg-emerald-50 w-fit px-1.5 py-0.5 rounded">
                  <ArrowUpRight size={12} /> 12.5%{" "}
                  <span className="text-slate-500 font-normal">
                    from last month
                  </span>
                </div>
              </div>
              {/* Mini Sparkline */}
              <div className="h-30 w-30 absolute top-13 right-5">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={REVENUE_DATA.slice(0, 10)}>
                    <Line
                      type="monotone"
                      dataKey="current"
                      stroke="#06b6d4"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={true}
                      animationDuration={2000}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Units Sold */}
          <Reveal
            delay={0.3}
            className="bg-white p-5 rounded-lg border border-slate-200 flex flex-col justify-between "
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-slate-900 text-sm font-semibold">Units Sold</h3>
            </div>
            <div className="mb-4">
              <div className="flex items-end gap-2 ">
                <span className="text-2xl font-bold text-slate-900">
                  <AnimatedCounter value={32854} />
                </span>
                <span className="text-emerald-600 text-xs font-medium mb-1">
                  ▲ 12.6%
                </span>
                <span className="text-slate-500 text-xs mb-1 ml-auto">
                  42% to target
                </span>
              </div>
              {/* Custom Bar Progress */}
              <div className="flex gap-0.5 h-8 items-end">
                {[...Array(30)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: i < 15 ? "100%" : "100%", opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.05 }}
                    className={cn(
                      "flex-1 ",
                      i < 12
                        ? "bg-gradient-to-b from-cyan-400 via-cyan-500 to-indigo-600"
                        : "bg-slate-100",
                    )}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Card 3: New Customers */}
          <Reveal
            delay={0.4}
            className="bg-white p-5 rounded-lg border border-slate-200 "
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-slate-900 text-sm font-semibold">New Customers</h3>
            </div>
            <div className="flex gap-4">
              <div className="flex-1 p-3 bg-gradient-to-br from-cyan-50 via-cyan-50 to-indigo-50 rounded-xl border border-cyan-100">
                <div className="text-2xl font-bold text-slate-900">
                  <AnimatedCounter value={3286} />
                </div>
                <div className="text-xs text-slate-600 mt-1">Direct Store</div>
                <div className="h-1 w-full bg-slate-200 mt-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "70%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-cyan-500"
                  />
                </div>
              </div>
              <div className="flex-1 p-3 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-100">
                <div className="text-2xl font-bold text-slate-900">
                  <AnimatedCounter value={1843} />
                </div>
                <div className="text-xs text-slate-600 mt-1">Referral</div>
                <div className="h-1 w-full bg-amber-200 mt-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "40%" }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="h-full bg-amber-500"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 4: Purchase Rate */}
          <Reveal
            delay={0.5}
            className="bg-white p-5 relative rounded-lg border border-slate-200 flex flex-col justify-between "
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-slate-900 text-sm font-semibold">
                Purchase Rate
              </h3>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-2xl font-bold text-slate-900 mb-1">
                  <AnimatedCounter value={45.2} suffix="%" decimals={1} />
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                  <ArrowUpRight size={12} /> 9.2%{" "}
                  <span className="text-slate-500">growth</span>
                </div>
              </div>
              <div className="h-24 w-40 absolute top-12 right-5 ">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { v: 40 },
                      { v: 60 },
                      { v: 55 },
                      { v: 80 },
                      { v: 40 },
                      { v: 100 },
                    ]}
                  >
                    <Bar
                      dataKey="v"
                      fill="#06b6d4"
                      radius={[2, 2, 0, 0]}
                      isAnimationActive={true}
                      animationDuration={1500}
                    >
                      {[
                        { v: 40 },
                        { v: 60 },
                        { v: 55 },
                        { v: 80 },
                        { v: 40 },
                        { v: 100 },
                      ].map((entry, index) => (
                        <cell
                          key={`cell-${index}`}
                          fill={index === 1 ? "#cbd5e1" : "#06b6d4"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>
        </div>

        {/* --- Main Charts Section --- */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Line Chart */}
          <Reveal
            delay={0.6}
            className="col-span-2 bg-white p-6 rounded-lg border border-slate-200 "
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base font-bold text-slate-900">
                    Revenue Growth
                  </h3>
                  <ArrowUpRight size={16} className="text-slate-400" />
                </div>
                <div className="text-3xl font-bold text-slate-900">
                  <AnimatedCounter value={1025000} prefix="$" />
                </div>
                <div className="text-xs text-slate-500">
                  Total 12-Month Revenue
                </div>
              </div>
              <MoreHorizontal className="text-slate-400 cursor-pointer" />
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={REVENUE_DATA}
                  margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="colorCurrent"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                  />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 10 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 10 }}
                    tickFormatter={(val) => `${val / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "none",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                    cursor={{ stroke: "#e2e8f0", strokeWidth: 1 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="current"
                    stroke="#06b6d4"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorCurrent)"
                    animationDuration={2500}
                    animationEasing="ease-in-out"
                  />
                  <Area
                    type="monotone"
                    dataKey="previous"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorPrev)"
                    animationDuration={3000}
                    animationEasing="ease-in-out"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 p-4 bg-cyan-50 rounded-xl flex items-start gap-3 border border-cyan-100">
              <div className="p-1.5 bg-cyan-100 rounded-md text-cyan-700 mt-0.5">
                <Zap size={14} />
              </div>
              <div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The strong growth in August{" "}
                  <span className="text-cyan-700 font-bold">(+5.8%)</span> is a
                  good indicator. AI recommends scaling online marketing
                  strategies.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Bar Chart */}
          <Reveal
            delay={0.7}
            className="col-span-1 bg-white p-6 rounded-lg border border-slate-200 relative overflow-hidden "
          >
            <div className="flex justify-between items-center mb-6 z-10 relative">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base font-bold text-slate-900">
                    Sales Volume
                  </h3>
                </div>
                <div className="text-3xl font-bold text-slate-900">
                  <AnimatedCounter value={129458} prefix="$" />
                </div>
                <div className="text-xs text-slate-500">Total Units Sold</div>
              </div>
              <MoreHorizontal className="text-slate-400 cursor-pointer" />
            </div>

            <div className="h-60 w-full mb-6 relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SALES_VOLUME_DATA}>
                  <defs>
                    <linearGradient
                      id="barGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#06b6d400" />
                      <stop offset="50%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#4f46e5" />
                    </linearGradient>
                  </defs>
                  <Bar
                    dataKey="volume"
                    fill="url(#barGradient)"
                    radius={[4, 4, 0, 0]}
                    animationDuration={4000}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-3 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl relative z-10">
              <div className="flex items-center gap-2 text-[10px] text-slate-500 mb-1">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
                AI Insights
              </div>
              <p className="text-xs text-slate-600">
                Sales volume has met{" "}
                <span className="font-bold text-slate-900">86%</span> of the
                target. AI recommends promotional activities in Q3 to close the
                gap.
              </p>
            </div>
          </Reveal>
        </div>

        {/* --- Bottom Section: Table & AI Chat --- */}
        <div className="grid grid-cols-4 gap-6">
          {/* Table */}
        <TableX/>

          {/* AI Widget */}
          <Reveal2 delay={0} className="col-span-1 relative">
            <div className="bg-white rounded-lg border border-slate-200 h-full p-6 flex flex-col justify-center items-center text-center relative overflow-hidden ">
              {/* Glowing orb background effect */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-10 left-1/2 -translate-x-1/2 w-32 h-32 bg-cyan-400 rounded-full blur-[60px] opacity-20"
              />

              <div className="relative z-10 mb-4">
                <div className="w-16 h-16 rounded-full bg-slate-900 p-0.5 shadow-lg">
                   <img
                  src="https://png.pngtree.com/png-vector/20240124/ourmid/pngtree-jellyfish-in-the-blue-sea-png-image_11487849.png"
                  className="h-full w-full object-cover"
                ></img>
                </div>
              </div>

              <h3 className="relative z-10 font-semibold text-slate-900 mb-2">
                How can I help you grow
                <br />
                your sales today?
              </h3>

              <div className="relative z-10 flex gap-2 mb-6">
                <button className="text-[10px] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full transition-colors text-slate-700">
                  Top product this month?
                </button>
                <button className="text-[10px] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full transition-colors text-slate-700">
                  Why fewer signups?
                </button>
              </div>

              <div className="relative z-10 w-full mt-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Need quick insights..."
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-cyan-100 focus:bg-white transition-all outline-none"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white rounded-lg flex items-center justify-center hover:scale-105 transition-transform">
                    <Mic size={14} />
                  </button>
                </div>
                <div className="flex gap-3 mt-3 ml-1">
                  <Plus
                    size={14}
                    className="text-slate-400 cursor-pointer hover:text-slate-600"
                  />
                  <ImageIcon
                    size={14}
                    className="text-slate-400 cursor-pointer hover:text-slate-600"
                  />
                  <Mic
                    size={14}
                    className="text-slate-400 cursor-pointer hover:text-slate-600"
                  />
                </div>
              </div>
            </div>
          </Reveal2>
        </div>
      </main>
    </div>
  );
}