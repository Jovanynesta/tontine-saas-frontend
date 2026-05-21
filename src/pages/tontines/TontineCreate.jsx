import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeftIcon, BanknotesIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { tontineService } from '../../services/api';
import toast from 'react-hot-toast';

const configsRapides = [
  { nom: 'Tontine Mensuelle', frequence: 'mensuelle', montant: 50000, membres: 12, description: 'Configuration classique : 12 membres, cotisation mensuelle' },
  { nom: 'Tontine Hebdomadaire', frequence: 'hebdomadaire', montant: 25000, membres: 10, description: 'Idéal pour les groupes dynamiques avec des cotisations fréquentes' },
  { nom: 'Tontine Bimensuelle', frequence: 'bimensuelle', montant: 100000, membres: 6, description: 'Pour des montants plus importants avec moins de membres' },
];

export default function TontineCreate() {
  const navigate = useNavigate();
  const [chargement, setChargement] = useState(false);
  const [form, setForm] = useState({
    nom: '',
    description: '',
    montantCotisation: 50000,
    frequence: 'mensuelle',
    nombreMaxMembres: 12,
    dateDebut: '',
    dateFin: '',
  });

  const updateForm = (field, value) => setForm({ ...form, [field]: value });

  const appliquerConfig = (config) => {
    setForm({
      ...form,
      nom: config.nom,
      description: config.description,
      montantCotisation: config.montant,
      frequence: config.frequence,
      nombreMaxMembres: config.membres,
    });
    toast.success('Configuration rapide appliquée !');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setChargement(true);
    try {
      await tontineService.create(form);
      toast.success('Tontine créée avec succès !');
      navigate('/tontines');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/tontines" className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 transition-colors">
          <ArrowLeftIcon className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Créer une tontine</h1>
          <p className="text-sm text-gray-500 mt-1">Configurez votre nouvelle tontine en quelques clics</p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <SparklesIcon className="h-5 w-5 text-amber-500" />
          <h3 className="font-semibold text-gray-900">Configuration rapide</h3>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {configsRapides.map((config) => (
            <button key={config.nom} onClick={() => appliquerConfig(config)}
              className="rounded-xl border border-gray-200 p-4 text-left hover:border-emerald-300 hover:bg-emerald-50 transition-all">
              <p className="font-medium text-gray-900 text-sm">{config.nom}</p>
              <p className="text-xs text-gray-500 mt-1">{new Intl.NumberFormat('fr-FR').format(config.montant)} XAF · {config.membres} membres</p>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 space-y-5">
        <div className="flex items-center gap-2 mb-2">
          <BanknotesIcon className="h-5 w-5 text-emerald-600" />
          <h3 className="font-semibold text-gray-900">Détails de la tontine</h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom de la tontine</label>
          <input type="text" required value={form.nom} onChange={(e) => updateForm('nom', e.target.value)} placeholder="Ex: Tontine Famille"
            className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
          <textarea value={form.description} onChange={(e) => updateForm('description', e.target.value)} placeholder="Décrivez brièvement cette tontine..." rows={3}
            className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none resize-none" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Montant de la cotisation (XAF)</label>
            <input type="number" required min="1000" value={form.montantCotisation} onChange={(e) => updateForm('montantCotisation', Number(e.target.value))}
              className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Fréquence</label>
            <select value={form.frequence} onChange={(e) => updateForm('frequence', e.target.value)}
              className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none appearance-none bg-white">
              <option value="hebdomadaire">Hebdomadaire</option>
              <option value="bimensuelle">Bimensuelle</option>
              <option value="mensuelle">Mensuelle</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Nombre max de membres</label>
            <input type="number" required min="2" max="50" value={form.nombreMaxMembres} onChange={(e) => updateForm('nombreMaxMembres', Number(e.target.value))}
              className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Date de début</label>
            <input type="date" required value={form.dateDebut} onChange={(e) => updateForm('dateDebut', e.target.value)}
              className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Date de fin</label>
            <input type="date" value={form.dateFin} onChange={(e) => updateForm('dateFin', e.target.value)}
              className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <Link to="/tontines" className="rounded-xl px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">Annuler</Link>
          <button type="submit" disabled={chargement}
            className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors disabled:opacity-50">
            {chargement ? 'Création...' : 'Créer la tontine'}
          </button>
        </div>
      </form>
    </div>
  );
}
