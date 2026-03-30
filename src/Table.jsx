import React from "react";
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
  Table,
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import { motion } from "framer-motion";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const StatusBadge = ({ status }) => {
  const styles = {
    Paid: "bg-teal-50 text-teal-600 border-teal-100",
    Unpaid: "bg-gray-50 text-gray-500 border-gray-200",
    Refunded: "bg-red-50 text-red-500 border-red-100",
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

const TableX = () => {
  const fadeInUp = {
    hidden: {
      opacity: 0,
      y: 30,
      filter: "blur(10px)",
    },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 40,
        damping: 15,
        mass: 1,
      },
    },
  };
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="col-span-3 bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm"
    >
      <div className="p-5 border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <LayoutGrid size={16} className="text-slate-500" />
          <h3 className="font-semibold text-slate-900">Quick Order list</h3>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-1">
            <Upload size={12} /> Import
          </button>
          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-1">
            Filter
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-xs text-slate-500 border-b border-slate-100">
              <th className="p-4 font-medium pl-6">
                <input type="checkbox" className="rounded border-slate-300" />
              </th>
              <th className="p-4 font-medium">Order ID</th>
              <th className="p-4 font-medium">Customer</th>
              <th className="p-4 font-medium">Product</th>
              <th className="p-4 font-medium">Quantity</th>
              <th className="p-4 font-medium">Order Date</th>
              <th className="p-4 font-medium">Amount</th>
              <th className="p-4 font-medium">Payment</th>
              <th className="p-4 font-medium pr-6">Action</th>
            </tr>
          </thead>
          <motion.tbody
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            className="text-sm"
          >
            {ORDERS.map((order, i) => (
              <motion.tr
                key={order.id}
                variants={{
                  hidden: { opacity: 0, x: -30, filter: "blur(10px)" },
                  show: {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    transition: { type: "spring", stiffness: 50 },
                  },
                }}
                className="group hover:bg-slate-50/70 transition-colors border-b border-slate-50 last:border-none"
              >
                <td className="p-4 pl-6">
                  <input type="checkbox" className="rounded border-slate-300" />
                </td>
                <td className="p-4 text-slate-600">{order.id}</td>
                <td className="p-4 font-medium text-slate-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-200 to-slate-300">
                    <img
                  src="https://png.pngtree.com/png-vector/20240124/ourmid/pngtree-jellyfish-in-the-blue-sea-png-image_11487849.png"
                  className="h-full w-full object-cover"
                ></img>
                  </div>
                  {order.customer}
                </td>
                <td className="p-4 text-slate-700">{order.product}</td>
                <td className="p-4 text-slate-700">{order.qty}</td>
                <td className="p-4 text-slate-600">{order.date}</td>
                <td className="p-4 font-semibold text-slate-900">
                  ${order.amount.toFixed(2)}
                </td>
                <td className="p-4">
                  <StatusBadge status={order.status} />
                </td>
                <td className="p-4 pr-6 text-slate-400 group-hover:text-slate-600 cursor-pointer text-center">
                  •••
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default TableX;