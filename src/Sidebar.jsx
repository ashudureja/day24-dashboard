import React from 'react'
import { motion } from 'framer-motion';
import { 
  LayoutGrid, ShoppingBag, Users, Settings, Bell, Search, ChevronDown, 
  Plus, Upload, MoreHorizontal, ArrowUpRight, ArrowDownRight, Zap, 
  MessageCircle, Mic, Image as ImageIcon, CheckCircle2, XCircle, RefreshCcw
} from 'lucide-react';

import { clsx,} from 'clsx';
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
import { twMerge } from 'tailwind-merge';

const SidebarItem = ({ icon: Icon, active = false }) => (
  <div className={cn(
    "p-3 rounded-xl cursor-pointer transition-all duration-300 group mb-4",
    active ? "bg-black text-white shadow-lg shadow-black/20" : "hover:bg-gray-100 text-gray-500"
  )}>
    <Icon size={22} className={cn("transition-transform group-hover:scale-110", active && "text-white")} />
  </div>
);

const Sidebar = () => {
  return (
     <motion.aside 
        initial={{ x: -100 }} animate={{ x: 0 }} transition={{ duration: 0.8, ease: "anticipate" }}
        className="w-20 bg-gray-100 border-r border-gray-100 flex flex-col items-center py-8 z-50"
      >
        <div className="mb-10 shadow-brand p-2 bg-black rounded-xl text-white">
          <Zap size={24} fill="white" />
        </div>
        
        <div className="flex-1 w-full flex flex-col items-center">
          <SidebarItem icon={LayoutGrid}  />
          <SidebarItem icon={ShoppingBag} />
          <SidebarItem icon={Users} />
          <SidebarItem icon={ImageIcon} />
          <SidebarItem icon={Settings} />
        </div>

        <div className="mt-auto">
           <img
                  src="https://media2.giphy.com/media/v1.Y2lkPTZjMDliOTUybHo2NXk4Y3hrampxNW5wcDlnYnUwd3VicmMwdGI5cWx6ZGZsbmJ6biZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/iHumILYzkYlJT6G2B6/source.gif"
                  className="h-full w-full object-cover"
                ></img>
        </div>
      </motion.aside>
  )
}

export default Sidebar