import { useState, useEffect } from 'react';
import { CheckIcon, BellIcon, ExclamationTriangleIcon, InformationCircleIcon, CheckCircleIcon, ClockIcon } from '@heroicons/react/24/outline';
import { notificationService } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const typeIcons = {
  succes: CheckCircleIcon,
  alerte: ExclamationTriangleIcon,
  info: InformationCircleIcon,
  rappel: ClockIcon,
};

const typeColors = {
  succes: 'text-emerald-500 bg-emerald-50',
  alerte: 'text-amber-500 bg-amber-50',
  info: 'text-blue-500 bg-blue-50',
  rappel: 'text-violet-500 bg-violet-50',
};

export default function NotificationList() {
  const [notifications, setNotifications] = useState([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    const charger = async () => {
      try {
        const data = await notificationService.getAll();
        setNotifications(data);
      } finally {
        setChargement(false);
      }
    };
    charger();
  }, []);

  const marquerLue = async (id) => {
    await notificationService.markAsRead(id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, lue: true } : n)));
  };

  const marquerToutesLues = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, lue: true })));
  };

  const formatDate = (d) => {
    const date = new Date(d);
    const now = new Date();
    const diff = now - date;
    const heures = Math.floor(diff / (1000 * 60 * 60));
    const jours = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (heures < 1) return "À l'instant";
    if (heures < 24) return `Il y a ${heures}h`;
    if (jours < 7) return `Il y a ${jours}j`;
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };

  const nonLues = notifications.filter((n) => !n.lue).length;

  if (chargement) return <LoadingSpinner text="Chargement des notifications..." />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-sm text-gray-500 mt-1">{nonLues} non lue(s)</p>
        </div>
        {nonLues > 0 && (
          <button onClick={marquerToutesLues}
            className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors">
            <CheckIcon className="h-4 w-4" /> Tout marquer comme lu
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-12 shadow-sm border border-gray-100 text-center">
          <BellIcon className="h-12 w-12 text-gray-300 mb-4" />
          <p className="text-gray-500">Aucune notification</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => {
            const Icon = typeIcons[n.type] || InformationCircleIcon;
            return (
              <div key={n.id}
                className={`flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm border transition-all cursor-pointer ${n.lue ? 'border-gray-100' : 'border-emerald-200 bg-emerald-50/30'}`}
                onClick={() => !n.lue && marquerLue(n.id)}>
                <div className={`flex-shrink-0 rounded-xl p-2.5 ${typeColors[n.type]}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`text-sm font-semibold ${n.lue ? 'text-gray-700' : 'text-gray-900'}`}>{n.titre}</h3>
                    <span className="text-xs text-gray-400 whitespace-nowrap">{formatDate(n.date)}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{n.message}</p>
                </div>
                {!n.lue && <div className="flex-shrink-0 mt-1.5 h-2.5 w-2.5 rounded-full bg-emerald-500" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
