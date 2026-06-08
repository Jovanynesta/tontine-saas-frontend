import { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
import Badge from '../../components/Badge';
import LoadingSpinner from '../../components/LoadingSpinner';
import { contributionService } from '../../services/api';

const statutLabels = { payee: 'Payée', en_retard: 'En retard', en_attente: 'En attente' };
const statutVariantes = { payee: 'succes', en_retard: 'danger', en_attente: 'alerte' };

export default function ContributionList() {
  const [contributions, setContributions] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [recherche, setRecherche] = useState('');
  const [filtreStatut, setFiltreStatut] = useState('tous');

  useEffect(() => {
    const charger = async () => {
      try {
        const data = await contributionService.getAll();
        setContributions(data);
      } finally {
        setChargement(false);
      }
    };
    charger();
  }, []);

  const formatMontant = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' XAF';
  const formatDate = (d) => d ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '—';

  const filtrees = contributions.filter((c) => {
    const matchRecherche = c.membreNom.toLowerCase().includes(recherche.toLowerCase()) || c.tontineNom.toLowerCase().includes(recherche.toLowerCase());
    const matchStatut = filtreStatut === 'tous' || c.statut === filtreStatut;
    return matchRecherche && matchStatut;
  });

  const totalPayees = contributions.filter((c) => c.statut === 'payee').reduce((acc, c) => acc + c.montant, 0);
  const totalEnRetard = contributions.filter((c) => c.statut === 'en_retard').length;
  const totalEnAttente = contributions.filter((c) => c.statut === 'en_attente').length;

  if (chargement) return <LoadingSpinner text="Chargement des cotisations..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Cotisations</h1>
        <p className="text-sm text-gray-500 mt-1">Suivi de toutes les cotisations</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-100">
          <p className="text-sm text-emerald-600 font-medium">Total collecté</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{formatMontant(totalPayees)}</p>
        </div>
        <div className="rounded-xl bg-rose-50 p-4 border border-rose-100">
          <p className="text-sm text-rose-600 font-medium">En retard</p>
          <p className="text-2xl font-bold text-rose-700 mt-1">{totalEnRetard} cotisation(s)</p>
        </div>
        <div className="rounded-xl bg-amber-50 p-4 border border-amber-100">
          <p className="text-sm text-amber-600 font-medium">En attente</p>
          <p className="text-2xl font-bold text-amber-700 mt-1">{totalEnAttente} cotisation(s)</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input type="text" placeholder="Rechercher par membre ou tontine..." value={recherche} onChange={(e) => setRecherche(e.target.value)}
            className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
        </div>
        <div className="relative">
          <FunnelIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <select value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}
            className="rounded-xl border border-gray-300 py-2.5 pl-10 pr-8 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none appearance-none bg-white">
            <option value="tous">Tous les statuts</option>
            <option value="payee">Payée</option>
            <option value="en_retard">En retard</option>
            <option value="en_attente">En attente</option>
          </select>
        </div>
      </div>

      <div className="rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Membre</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Tontine</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Montant</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Tour</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Date</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Méthode</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtrees.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{c.membreNom}</td>
                  <td className="px-6 py-4 text-gray-500">{c.tontineNom}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">{formatMontant(c.montant)}</td>
                  <td className="px-6 py-4 text-gray-500">Tour {c.tour}</td>
                  <td className="px-6 py-4 text-gray-500">{formatDate(c.datePaiement)}</td>
                  <td className="px-6 py-4 text-gray-500">{c.methode || '—'}</td>
                  <td className="px-6 py-4"><Badge texte={statutLabels[c.statut]} variante={statutVariantes[c.statut]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
