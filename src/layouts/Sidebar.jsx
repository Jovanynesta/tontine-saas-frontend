import { NavLink } from 'react-router-dom';
import {
  HomeIcon,
  UserGroupIcon,
  BanknotesIcon,
  CurrencyDollarIcon,
  BellIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ArrowRightStartOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { authService } from '../services/api';

const navigation = [
  { nom: 'Tableau de bord', href: '/dashboard', icone: HomeIcon },
  { nom: 'Tontines', href: '/tontines', icone: BanknotesIcon },
  { nom: 'Membres', href: '/membres', icone: UserGroupIcon },
  { nom: 'Cotisations', href: '/cotisations', icone: CurrencyDollarIcon },
  { nom: 'Notifications', href: '/notifications', icone: BellIcon },
  { nom: 'Rapports', href: '/rapports', icone: ChartBarIcon },
  { nom: 'Paramètres', href: '/parametres', icone: Cog6ToothIcon },
];

export default function Sidebar({ ouvert, onFermer }) {
  const user = authService.getUser();

  const handleLogout = () => {
    authService.logout();
    window.location.href = '/connexion';
  };

  return (
    <>
      {ouvert && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onFermer} />
      )}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-gray-900 transition-transform duration-300 lg:translate-x-0 ${ouvert ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center gap-3 px-6 border-b border-gray-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-lg">
            T
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">TontineSaaS</h1>
            <p className="text-[10px] text-gray-400 -mt-0.5">Gestion intelligente</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
          {navigation.map((item) => (
            <NavLink
              key={item.nom}
              to={item.href}
              onClick={onFermer}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              <item.icone className="h-5 w-5 flex-shrink-0" />
              {item.nom}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-gray-800 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white text-sm font-bold">
              {user?.prenom?.[0]}{user?.nom?.[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-white">{user?.prenom} {user?.nom}</p>
              <p className="truncate text-xs text-gray-400">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-gray-400 hover:bg-gray-800 hover:text-rose-400 transition-colors"
          >
            <ArrowRightStartOnRectangleIcon className="h-5 w-5" />
            Déconnexion
          </button>
        </div>
      </aside>
    </>
  );
}
