import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BanknotesIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import StatCard from '../../components/StatCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import Badge from '../../components/Badge';
import { tontineService, contributionService } from '../../services/api';
import { activitesRecentes, chartDataContributions, chartDataMembres } from '../../data/mockData';

export default function Dashboard() {
  const [tontines, setTontines] = useState([]);
  const [contributions, setContributions] = useState([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    const chargerDonnees = async () => {
      try {
        const [tontinesData, contribData] = await Promise.all([
          tontineService.getAll(),
          contributionService.getAll(),
        ]);
        setTontines(tontinesData);
        setContributions(contribData);
      } finally {
        setChargement(false);
      }
    };
    chargerDonnees();
  }, []);

  if (chargement) return <LoadingSpinner text="Chargement du tableau de bord..." />;

  const tontinesActives = tontines.filter((t) => t.statut === 'active').length;
  const totalMembres = new Set(tontines.flatMap((t) => t.membres)).size;
  const totalCollecte = tontines.reduce((acc, t) => acc + t.totalCollecte, 0);
  const enRetard = contributions.filter((c) => c.statut === 'en_retard').length;

  const formatMontant = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' XAF';
  const formatDate = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

  const typeIcones = {
    paiement: <CurrencyDollarIcon className="h-5 w-5 text-emerald-500" />,
    rappel: <ClockIcon className="h-5 w-5 text-amber-500" />,
    membre: <UserGroupIcon className="h-5 w-5 text-blue-500" />,
    tour: <ArrowTrendingUpIcon className="h-5 w-5 text-violet-500" />,
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-sm text-gray-500 mt-1">Vue d&apos;ensemble de vos tontines</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard titre="Tontines actives" valeur={tontinesActives} icone={BanknotesIcon} couleur="emerald" sousTitre={`${tontines.length} au total`} />
        <StatCard titre="Membres" valeur={totalMembres} icone={UserGroupIcon} couleur="blue" sousTitre="Tous groupes confondus" />
        <StatCard titre="Total collecté" valeur={formatMontant(totalCollecte)} icone={CurrencyDollarIcon} couleur="violet" />
        <StatCard titre="Paiements en retard" valeur={enRetard} icone={ExclamationTriangleIcon} couleur="rose" sousTitre="À relancer" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cotisations mensuelles</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={chartDataContributions}>
              <defs>
                <linearGradient id="colorMontant" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip formatter={(v) => formatMontant(v)} labelStyle={{ fontWeight: 600 }} />
              <Area type="monotone" dataKey="montant" stroke="#059669" strokeWidth={2} fill="url(#colorMontant)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des membres</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartDataMembres}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="actifs" fill="#059669" radius={[4, 4, 0, 0]} name="Actifs" />
              <Bar dataKey="inactifs" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Inactifs" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Activité récente</h3>
            <Link to="/notifications" className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">Tout voir</Link>
          </div>
          <div className="space-y-4">
            {activitesRecentes.map((a) => (
              <div key={a.id} className="flex items-start gap-3 rounded-xl p-3 hover:bg-gray-50 transition-colors">
                <div className="mt-0.5">{typeIcones[a.type]}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{a.action}</p>
                  <p className="text-sm text-gray-500 truncate">{a.details}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{a.tontine}</p>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">{formatDate(a.date)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Mes tontines</h3>
            <Link to="/tontines" className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">Tout voir</Link>
          </div>
          <div className="space-y-3">
            {tontines.filter((t) => t.statut === 'active').slice(0, 4).map((t) => (
              <Link key={t.id} to={`/tontines/${t.id}`} className="flex items-center justify-between rounded-xl p-3 hover:bg-gray-50 transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{t.nom}</p>
                  <p className="text-xs text-gray-500">Tour {t.tourActuel}/{t.totalTours} · {t.nombreMembres} membres</p>
                </div>
                <div className="text-right">
                  <Badge texte={t.frequence} variante="info" />
                  <div className="mt-1.5 h-1.5 w-24 rounded-full bg-gray-100">
                    <div className="h-1.5 rounded-full bg-emerald-500" style={{ width: `${(t.tourActuel / t.totalTours) * 100}%` }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
