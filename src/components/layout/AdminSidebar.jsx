import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation.js';

export default function AdminSidebar({ open, onClose }) {
  const groups = [...new Set(NAV_ITEMS.map((n) => n.group))];
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/25 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 overflow-y-auto border-r border-headerBorder bg-white p-4 transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-2 flex items-center justify-between px-2 pb-3 pt-1">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold font-semibold text-white">M9</span>
            <span className="text-lg font-semibold">Memories 9</span>
          </div>
          <button className="rounded-full p-1 hover:bg-beige lg:hidden" onClick={onClose} aria-label="Close menu"><X size={18} /></button>
        </div>
        {groups.map((g) => (
          <div key={g} className="mb-2">
            <p className="px-3 pb-1.5 pt-4 text-xs font-medium tracking-wide text-muted">{g}</p>
            <nav className="space-y-0.5">
              {NAV_ITEMS.filter((n) => n.group === g).map(({ path, label, icon: Icon }) => (
                <NavLink
                  key={path} to={path} end={path === '/'}
                  className={({ isActive }) => `relative flex items-center gap-3 rounded-full px-3 py-2.5 transition-colors ${isActive ? 'font-medium text-[#252525]' : 'text-muted hover:bg-beige hover:text-ink'}`}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-activeNav" transition={{ type: 'spring', stiffness: 400, damping: 36 }} />}
                      <Icon size={18} className="relative z-10 flex-none" />
                      <span className="relative z-10">{label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        ))}
      </aside>
    </>
  );
}
