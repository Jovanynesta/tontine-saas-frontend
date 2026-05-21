import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeftIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import Badge from '../../components/Badge';
import LoadingSpinner from '../../components/LoadingSpinner';
import { tontineService, contributionService } from '../../services/api';
import { schedules, membres as allMembres } from '../../data/mockData';

const statutLabels = { active: 'Active', en_attente: 'En attente', terminee: 'Terminée' };
const statutVariantes = { active: 'succes', en_attente: 'alerte', terminee: 'default' };

export default function TontineDetail() {
  const { id } = useParams();
  const [tontine, setTontine] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [onglet, setOnglet] = useState('apercu');

  useEffect(() => {
    const charger = async () => {
      try {
        const [t, c] = await Promise.all([
          tontineService.getById(id),
          contributionService.getByTontine(id),
        ]);
        setTontine(t);
        setContributions(c);
      } finally {
        setChargement(false);
      }
    };
    charger();
  }, [id]);

  if (chargement) return <LoadingSpinner text="Chargement de la tontine..." />;
  if (!tontine) return <div className="text-center py-12 text-gray-500">Tontine introuvable</div>;

  const formatMontant = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' XAF';
  const formatDate = (d) => d ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '—';

  const membresData = allMembres.filter((m) => tontine.membres.includes(m.id));
  const contribStatuts = { payee: 'succes', en_retard: 'danger', en_attente: 'alerte' };
  const contribLabels = { payee: 'Payée', en_retard: 'En retard', en_attente: 'En attente' };

  const onglets = [
    { id: 'apercu', nom: 'Aperçu' },
    { id: 'membres', nom: 'Membres' },
    { id: 'cotisations', nom: 'Cotisations' },
    { id: 'calendrier', nom: 'Calendrier' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/tontines" className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 transition-colors">
          <ArrowLeftIcon className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{tontine.nom}</h1>
            <Badge texte={statutLabels[tontine.statut]} variante={statutVariantes[tontine.statut]} />
          </div>
          <p className="text-sm text-gray-500 mt-1">{tontine.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl bg-white p-4 shadow-sm border border-gray-100 text-center">
          <CurrencyDollarIcon className="h-6 w-6 text-emerald-500 mx-auto mb-1" />
          <p className="text-xl font-bold text-gray-900">{formatMontant(tontine.montantCotisation)}</p>
          <p className="text-xs text-gray-500">Cotisation</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm border border-gray-100 text-center">
          <UserGroupIcon className="h-6 w-6 text-blue-500 mx-auto mb-1" />
          <p className="text-xl font-bold text-gray-900">{tontine.nombreMembres}/{tontine.nombreMaxMembres}</p>
          <p className="text-xs text-gray-500">Membres</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm border border-gray-100 text-center">
          <CalendarDaysIcon className="h-6 w-6 text-violet-500 mx-auto mb-1" />
          <p className="text-xl font-bold text-gray-900">Tour {tontine.tourActuel}/{tontine.totalTours}</p>
          <p className="text-xs text-gray-500">Progression</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm border border-gray-100 text-center">
          <CurrencyDollarIcon className="h-6 w-6 text-amber-500 mx-auto mb-1" />
          <p className="text-xl font-bold text-gray-900">{formatMontant(tontine.totalCollecte)}</p>
          <p className="text-xs text-gray-500">Total collecté</p>
        </div>
      </div>

      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {onglets.map((o) => (
            <button key={o.id} onClick={() => setOnglet(o.id)}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 ${onglet === o.id ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
              {o.nom}
            </button>
          ))}
        </nav>
      </div>

      {onglet === 'apercu' && (
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 space-y-4">
          <h3 className="font-semibold text-gray-900">Informations générales</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><p className="text-sm text-gray-500">Date de début</p><p className="font-medium text-gray-900">{formatDate(tontine.dateDebut)}</p></div>
            <div><p className="text-sm text-gray-500">Date de fin</p><p className="font-medium text-gray-900">{formatDate(tontine.dateFin)}</p></div>
            <div><p className="text-sm text-gray-500">Fréquence</p><p className="font-medium text-gray-900 capitalize">{tontine.frequence}</p></div>
            <div><p className="text-sm text-gray-500">Prochain paiement</p><p className="font-medium text-gray-900">{formatDate(tontine.prochainePaiement)}</p></div>
            <div><p className="text-sm text-gray-500">Bénéficiaire actuel</p><p className="font-medium text-gray-900">{tontine.beneficiaireActuel || '—'}</p></div>
          </div>
          {tontine.statut === 'active' && (
            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-500">Progression globale</span>
                <span className="font-medium">{Math.round((tontine.tourActuel / tontine.totalTours) * 100)}%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-gray-100">
                <div className="h-3 rounded-full bg-emerald-500 transition-all" style={{ width: `${(tontine.tourActuel / tontine.totalTours) * 100}%` }} />
              </div>
            </div>
          )}
        </div>
      )}

      {onglet === 'membres' && (
        <div className="rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left font-medium text-gray-500">Membre</th>
                  <th className="px-6 py-3 text-left font-medium text-gray-500">Email</th>
                  <th className="px-6 py-3 text-left font-medium text-gray-500">Téléphone</th>
                  <th className="px-6 py-3 text-left font-medium text-gray-500">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {membresData.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                          {m.prenom[0]}{m.nom[0]}
                        </div>
                        <span className="font-medium text-gray-900">{m.prenom} {m.nom}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{m.email}</td>
                    <td className="px-6 py-4 text-gray-500">{m.telephone}</td>
                    <td className="px-6 py-4"><Badge texte={m.statut === 'actif' ? 'Actif' : 'Inactif'} variante={m.statut === 'actif' ? 'succes' : 'danger'} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {onglet === 'cotisations' && (
        <div className="rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left font-medium text-gray-500">Membre</th>
                  <th className="px-6 py-3 text-left font-medium text-gray-500">Montant</th>
                  <th className="px-6 py-3 text-left font-medium text-gray-500">Date</th>
                  <th className="px-6 py-3 text-left font-medium text-gray-500">Méthode</th>
                  <th className="px-6 py-3 text-left font-medium text-gray-500">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {contributions.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{c.membreNom}</td>
                    <td className="px-6 py-4 text-gray-900">{formatMontant(c.montant)}</td>
                    <td className="px-6 py-4 text-gray-500">{c.datePaiement ? formatDate(c.datePaiement) : '—'}</td>
                    <td className="px-6 py-4 text-gray-500">{c.methode || '—'}</td>
                    <td className="px-6 py-4"><Badge texte={contribLabels[c.statut]} variante={contribStatuts[c.statut]} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {onglet === 'calendrier' && (
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Calendrier des tours</h3>
          <div className="space-y-3">
            {schedules.map((s) => (
              <div key={s.tour} className={`flex items-center gap-4 rounded-xl p-4 border ${s.statut === 'en_cours' ? 'border-emerald-200 bg-emerald-50' : 'border-gray-100'}`}>
                <div className="flex-shrink-0">
                  {s.statut === 'termine' && <CheckCircleIcon className="h-6 w-6 text-emerald-500" />}
                  {s.statut === 'en_cours' && <ClockIcon className="h-6 w-6 text-amber-500" />}
                  {s.statut === 'a_venir' && <ExclamationCircleIcon className="h-6 w-6 text-gray-300" />}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Tour {s.tour} — {s.beneficiaire}</p>
                  <p className="text-sm text-gray-500">{formatDate(s.date)}</p>
                </div>
                <div className="text-right">
                  {s.montantRecu && <p className="font-semibold text-emerald-600">{formatMontant(s.montantRecu)}</p>}
                  <Badge texte={s.statut === 'termine' ? 'Terminé' : s.statut === 'en_cours' ? 'En cours' : 'À venir'}
                    variante={s.statut === 'termine' ? 'succes' : s.statut === 'en_cours' ? 'alerte' : 'default'} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
