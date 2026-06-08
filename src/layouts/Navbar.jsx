import { Bars3Icon, BellIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import { notifications } from '../data/mockData';

export default function Navbar({ onToggleSidebar }) {
  const nonLues = notifications.filter((n) => !n.lue).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/80 backdrop-blur-lg px-4 lg:px-8">
      <button
        onClick={onToggleSidebar}
        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
      >
        <Bars3Icon className="h-6 w-6" />
      </button>

      <div className="flex-1 lg:ml-0">
        <h2 className="text-sm font-medium text-gray-400 hidden lg:block">
          Bienvenue sur votre espace tontine
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/notifications"
          className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100 transition-colors"
        >
          <BellIcon className="h-6 w-6" />
          {nonLues > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
              {nonLues}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
