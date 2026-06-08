import { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import Badge from '../../components/Badge';
import LoadingSpinner from '../../components/LoadingSpinner';
import Modal from '../../components/Modal';
import { membreService } from '../../services/api';
import toast from 'react-hot-toast';

export default function MemberList() {
  const [membres, setMembres] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [recherche, setRecherche] = useState('');
  const [membreSelectionne, setMembreSelectionne] = useState(null);

  useEffect(() => {
    const charger = async () => {
      try {
        const data = await membreService.getAll();
        setMembres(data);
      } finally {
        setChargement(false);
      }
    };
    charger();
  }, []);

  const filtres = membres.filter((m) => {
    const nom = `${m.prenom} ${m.nom}`.toLowerCase();
    return nom.includes(recherche.toLowerCase()) || m.email.toLowerCase().includes(recherche.toLowerCase());
  });

  const formatDate = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  if (chargement) return <LoadingSpinner text="Chargement des membres..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Membres</h1>
          <p className="text-sm text-gray-500 mt-1">{membres.length} membre(s) au total</p>
        </div>
        <button onClick={() => toast.success('Fonctionnalité bientôt disponible')}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
          <UserGroupIcon className="h-5 w-5" /> Ajouter un membre
        </button>
      </div>

      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input type="text" placeholder="Rechercher un membre..." value={recherche} onChange={(e) => setRecherche(e.target.value)}
          className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
      </div>

      <div className="rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Membre</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Téléphone</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Tontines</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Cotisations</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Statut</th>
                <th className="px-6 py-3 text-left font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtres.map((m) => (
                <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                        {m.prenom[0]}{m.nom[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{m.prenom} {m.nom}</p>
                        <p className="text-xs text-gray-400">{m.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{m.telephone}</td>
                  <td className="px-6 py-4 text-gray-900 font-medium">{m.tontinesCount}</td>
                  <td className="px-6 py-4">
                    <span className="text-emerald-600 font-medium">{m.cotisationsPayees}</span>
                    {m.cotisationsManquees > 0 && (
                      <span className="text-rose-500 ml-1">/ {m.cotisationsManquees} manquée(s)</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <Badge texte={m.statut === 'actif' ? 'Actif' : 'Inactif'} variante={m.statut === 'actif' ? 'succes' : 'danger'} />
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => setMembreSelectionne(m)} className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                      Détails
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal ouvert={!!membreSelectionne} onFermer={() => setMembreSelectionne(null)} titre="Détails du membre">
        {membreSelectionne && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-lg">
                {membreSelectionne.prenom[0]}{membreSelectionne.nom[0]}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{membreSelectionne.prenom} {membreSelectionne.nom}</h3>
                <p className="text-sm text-gray-500">{membreSelectionne.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div><p className="text-sm text-gray-500">Téléphone</p><p className="font-medium">{membreSelectionne.telephone}</p></div>
              <div><p className="text-sm text-gray-500">Inscription</p><p className="font-medium">{formatDate(membreSelectionne.dateInscription)}</p></div>
              <div><p className="text-sm text-gray-500">Tontines</p><p className="font-medium">{membreSelectionne.tontinesCount}</p></div>
              <div><p className="text-sm text-gray-500">Cotisations payées</p><p className="font-medium text-emerald-600">{membreSelectionne.cotisationsPayees}</p></div>
              <div><p className="text-sm text-gray-500">Cotisations manquées</p><p className="font-medium text-rose-500">{membreSelectionne.cotisationsManquees}</p></div>
              <div><p className="text-sm text-gray-500">Statut</p><Badge texte={membreSelectionne.statut === 'actif' ? 'Actif' : 'Inactif'} variante={membreSelectionne.statut === 'actif' ? 'succes' : 'danger'} /></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
