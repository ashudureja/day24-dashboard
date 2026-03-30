import React from "react";
import {
  Search,
  LayoutDashboard,
  FolderKanban,
  Calendar,
  BarChart2,
  Users,
  LifeBuoy,
  Settings,
  Bell,
  ChevronDown,
  MoreVertical,
  Moon,
  Sun,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Sliders,
  CheckCircle2,
  Trash2,
  Edit2,
} from "lucide-react";
import { motion } from "framer-motion";


const fadeInUp = {
  hidden: { 
    opacity: 0, 
    y: 30, 
    filter: 'blur(10px)' 
  },
  show: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { 
      type: "spring", 
      stiffness: 40, 
      damping: 15,
      mass: 1
    }
  }
};
const EmployeeTable = () => {
 const employees = [
  { name: "Lily-Rose Chedjou", email: "lilyrose@gmail.com", date: "Jan 16, 2025", status: "Paid", amount: "$100.14", img: "https://i.pravatar.cc/150?u=1" },
  { name: "Caitlyn King", email: "hi@caitlynking.com", date: "Jan 16, 2025", status: "Paid", amount: "$96.32", img: "https://i.pravatar.cc/150?u=2" },
  { name: "Marcus Lee", email: "marcus.lee@gmail.com", date: "Jan 15, 2025", status: "Pending", amount: "$120.00", img: "https://i.pravatar.cc/150?u=3" },
  { name: "Sofia Martinez", email: "sofia.martinez@gmail.com", date: "Jan 15, 2025", status: "Paid", amount: "$89.50", img: "https://i.pravatar.cc/150?u=4" },
  { name: "Ethan Walker", email: "ethan.walker@gmail.com", date: "Jan 14, 2025", status: "Failed", amount: "$110.75", img: "https://i.pravatar.cc/150?u=5" },
  { name: "Ava Thompson", email: "ava.thompson@gmail.com", date: "Jan 14, 2025", status: "Paid", amount: "$98.20", img: "https://i.pravatar.cc/150?u=6" },
  { name: "Noah Patel", email: "noah.patel@gmail.com", date: "Jan 13, 2025", status: "Paid", amount: "$105.90", img: "https://i.pravatar.cc/150?u=7" },
];

  return (
    <motion.div 
      variants={fadeInUp}
      className="bg-linear-to-b relative from-[#1d1e28] to-[#0f121b]  shadow-2xl shadow-black  rounded-2xl p-6 mt-6"
    >
      <div className="absolute h-50 w-50 rounded-full left-1/2 bg-[conic-gradient(from_0deg,rgba(255,255,255,0)_0deg,rgba(255,255,255,0.15)_180deg,rgba(255,255,255,0)_360deg)] blur-2xl mix-blend-plus-lighter"></div>
      <div className="bg-linear-to-l h-px w-full mix-blend-plus-lighter absolute from-transparent via-white/30 to-transparent top-0 left-0"></div>
      <div className="rounded-full blur-[20px] absolute bg-black/80 h-full w-15 right-0 top-0"></div>
       <div className="rounded-full blur-[20px] absolute bg-black/80 h-10 w-full right-0 bottom-0"></div>
      <div className="rounded-full blur-[50px] absolute bg-black/90 h-full w-15 left-0 top-0"></div>
      <div className="flex justify-between items-center mb-6">
        <h3 className=" text-gray-400 text-sm">Employees</h3>
        <div className="relative">
          <Search className="absolute left-3 top-2 text-gray-500 w-3 h-3" />
          <input
            type="text"
            placeholder="Search"
            className="bg-[#1a1d2d] shadow-brand text-xs text-gray-300 rounded-lg pl-8 pr-8 py-1.5 border border-transparent focus:border-indigo-500/50 outline-none w-48"
          />
          <span className="absolute right-2 top-2 text-[9px] text-gray-500 font-bold">
            ⌘K
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-gray-500 border-b border-gray-800">
              <th className="py-3 pl-4  flex items-center gap-2">
                <div className="w-4 h-4 rounded border border-gray-600" />{" "}
                Customer <ChevronDown size={12} />
              </th>
              <th className="py-3 ">
                Email <ChevronDown size={12} className="inline" />
              </th>
              <th className="py-3 ">
                Date <ChevronDown size={12} className="inline" />
              </th>
              <th className="py-3 ">
                Status <ChevronDown size={12} className="inline" />
              </th>
              <th className="py-3  text-right pr-4">
                Amount <ChevronDown size={12} className="inline" />
              </th>
            </tr>
          </thead>
          <motion.tbody 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            className="text-gray-300"
          >
            {employees.map((emp, i) => (
              <motion.tr
                key={i}
                variants={{
                  hidden: { opacity: 0, x: -30, filter: 'blur(10px)' },
                  show: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { type: "spring", stiffness: 50 } }
                }}
                className="group hover:bg-white/5 transition-colors border-b border-gray-800/50 last:border-0"
              >
                <td className="py-4 pl-4 flex items-center gap-3">
                  <div className="w-4 h-4 rounded border border-gray-600 group-hover:border-indigo-500 transition-colors" />
                  <img
                    src={emp.img}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div>
                    <div className=" text-white">{emp.name}</div>
                    <div className="text-[10px] text-gray-500">@username</div>
                  </div>
                </td>
                <td className="py-4 text-gray-400">{emp.email}</td>
                <td className="py-4 text-gray-400">{emp.date}</td>
                <td className="py-4">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#0f291e] text-emerald-400 border border-emerald-900/50 text-[10px]  shadow-[0_0_5px_rgba(16,185,129,0.2)]">
                    <div className="w-1 h-1 rounded-full bg-emerald-400" />{" "}
                    {emp.status}
                  </span>
                </td>
                <td className="py-4 text-right pr-4 flex items-center justify-end gap-4">
                  <span>{emp.amount}</span>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2
                      size={14}
                      className="text-gray-500 hover:text-red-400 cursor-pointer"
                    />
                    <Edit2
                      size={14}
                      className="text-gray-500 hover:text-white cursor-pointer"
                    />
                  </div>
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </motion.div>
  );
};


export default EmployeeTable;
