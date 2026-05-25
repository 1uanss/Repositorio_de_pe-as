import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, CubeIcon, ClipboardListIcon, WrenchScrewdriverIcon, DocumentChartBarIcon } from '@heroicons/react/24/outline';

const links = [
  { to: '/', label: 'Dashboard', icon: HomeIcon },
  { to: '/pecas', label: 'Peças', icon: CubeIcon },
  { to: '/movimentacoes', label: 'Movimentações', icon: ClipboardListIcon },
  { to: '/consertos', label: 'Consertos', icon: WrenchScrewdriverIcon },
  { to: '/relatorios', label: 'Relatórios', icon: DocumentChartBarIcon },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-800 text-gray-100 flex flex-col min-h-screen shadow-lg">
      <div className="h-16 flex items-center justify-center text-2xl font-bold tracking-wide border-b border-gray-700">TechStock</div>
      <nav className="flex-1 p-4 space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded transition font-medium ${isActive ? 'bg-blue-700 text-white' : 'hover:bg-gray-700'}`
            }
            end={to === '/'}
          >
            <Icon className="w-5 h-5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
