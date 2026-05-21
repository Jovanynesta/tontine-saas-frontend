import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusIcon, MagnifyingGlassIcon, FunnelIcon, UserGroupIcon, CalendarDaysIcon } from '@heroicons/react/24/outline';
import Badge from '../../components/Badge';
import LoadingSpinner from '../../components/LoadingSpinner';
import { tontineService } from '../../services/api';

const statutLabels = { active: 'Active', en_attente: 'En attente', terminee: 'Terminée' };
const statutVariantes = { active: 'succes', en_attente: 'alerte', terminee: 'default' };
const frequenceLabels = { mensuelle: 'Mensuelle', hebdomadaire: 'Hebdomadaire', bimensuelle: 'Bimensuelle' };

export default function TontineList() {
  const [tontines, setTontines] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [recherche, setRecherche] = useState('');
  const [filtreStatut, setFiltreStatut] = useState('tous');

  useEffect(() => {
    const charger = async () => {
      try {
        const data = await tontineService.getAll();
        setTontines(data);
      } finally {
        setChargement(false);
      }
    };
    charger();
  }, []);

  const formatMontant = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' XAF';

  const filtrees = tontines.filter((t) => {
    const matchRecherche = t.nom.toLowerCase().includes(recherche.toLowerCase());
    const matchStatut = filtreStatut === 'tous' || t.statut === filtreStatut;
    return matchRecherche && matchStatut;
  });

  if (chargement) return <LoadingSpinner text="Chargement des tontines..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tontines</h1>
          <p className="text-sm text-gray-500 mt-1">{tontines.length} tontine(s) au total</p>
        </div>
        <Link to="/tontines/creer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm">
          <PlusIcon className="h-5 w-5" /> Nouvelle tontine
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input type="text" placeholder="Rechercher une tontine..." value={recherche} onChange={(e) => setRecherche(e.target.value)}
            className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
        </div>
        <div className="relative">
          <FunnelIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <select value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}
            className="rounded-xl border border-gray-300 py-2.5 pl-10 pr-8 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none appearance-none bg-white">
            <option value="tous">Tous les statuts</option>
            <option value="active">Active</option>
            <option value="en_attente">En attente</option>
            <option value="terminee">Terminée</option>
          </select>
        </div>
      </div>

      {filtrees.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-12 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-500">Aucune tontine trouvée</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtrees.map((t) => (
            <Link key={t.id} to={`/tontines/${t.id}`} className="group rounded-2xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-emerald-200 transition-all">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">{t.nom}</h3>
                <Badge texte={statutLabels[t.statut]} variante={statutVariantes[t.statut]} />
              </div>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{t.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Cotisation</span>
                  <span className="font-semibold text-gray-900">{formatMontant(t.montantCotisation)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Fréquence</span>
                  <Badge texte={frequenceLabels[t.frequence]} variante="info" />
                </div>
                <div className="flex items-center gap-4 text-gray-500 pt-2 border-t border-gray-100">
                  <span className="flex items-center gap-1"><UserGroupIcon className="h-4 w-4" /> {t.nombreMembres}/{t.nombreMaxMembres}</span>
                  <span className="flex items-center gap-1"><CalendarDaysIcon className="h-4 w-4" /> Tour {t.tourActuel}/{t.totalTours}</span>
                </div>
              </div>
              {t.statut === 'active' && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>Progression</span>
                    <span>{Math.round((t.tourActuel / t.totalTours) * 100)}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-100">
                    <div className="h-2 rounded-full bg-emerald-500 transition-all" style={{ width: `${(t.tourActuel / t.totalTours) * 100}%` }} />
                  </div>
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
