import { useState } from 'react';
import { UserIcon, BellIcon, ShieldCheckIcon, PaintBrushIcon } from '@heroicons/react/24/outline';
import { authService } from '../../services/api';
import toast from 'react-hot-toast';

export default function Settings() {
  const user = authService.getUser();
  const [onglet, setOnglet] = useState('profil');
  const [profil, setProfil] = useState({
    nom: user?.nom || '',
    prenom: user?.prenom || '',
    email: user?.email || '',
    telephone: user?.telephone || '',
  });
  const [notifPrefs, setNotifPrefs] = useState({
    emailRappels: true,
    emailCotisations: true,
    emailNouveauxMembres: false,
    smsRappels: false,
  });

  const handleSaveProfil = (e) => {
    e.preventDefault();
    toast.success('Profil mis à jour avec succès !');
  };

  const handleSaveNotifs = (e) => {
    e.preventDefault();
    toast.success('Préférences de notification mises à jour !');
  };

  const onglets = [
    { id: 'profil', nom: 'Profil', icone: UserIcon },
    { id: 'notifications', nom: 'Notifications', icone: BellIcon },
    { id: 'securite', nom: 'Sécurité', icone: ShieldCheckIcon },
    { id: 'apparence', nom: 'Apparence', icone: PaintBrushIcon },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>
        <p className="text-sm text-gray-500 mt-1">Gérez votre compte et vos préférences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <nav className="flex lg:flex-col gap-2 lg:w-56 flex-shrink-0 overflow-x-auto">
          {onglets.map((o) => (
            <button key={o.id} onClick={() => setOnglet(o.id)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium whitespace-nowrap transition-all ${
                onglet === o.id ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'text-gray-600 hover:bg-gray-50'
              }`}>
              <o.icone className="h-5 w-5 flex-shrink-0" />
              {o.nom}
            </button>
          ))}
        </nav>

        <div className="flex-1">
          {onglet === 'profil' && (
            <form onSubmit={handleSaveProfil} className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 space-y-5">
              <h3 className="text-lg font-semibold text-gray-900">Informations personnelles</h3>
              <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-xl">
                  {profil.prenom[0]}{profil.nom[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{profil.prenom} {profil.nom}</p>
                  <p className="text-sm text-gray-500">{profil.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom</label>
                  <input type="text" value={profil.nom} onChange={(e) => setProfil({ ...profil, nom: e.target.value })}
                    className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Prénom</label>
                  <input type="text" value={profil.prenom} onChange={(e) => setProfil({ ...profil, prenom: e.target.value })}
                    className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <input type="email" value={profil.email} onChange={(e) => setProfil({ ...profil, email: e.target.value })}
                    className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Téléphone</label>
                  <input type="tel" value={profil.telephone} onChange={(e) => setProfil({ ...profil, telephone: e.target.value })}
                    className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button type="submit" className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
                  Enregistrer
                </button>
              </div>
            </form>
          )}

          {onglet === 'notifications' && (
            <form onSubmit={handleSaveNotifs} className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 space-y-5">
              <h3 className="text-lg font-semibold text-gray-900">Préférences de notification</h3>
              <div className="space-y-4">
                {[
                  { key: 'emailRappels', label: 'Rappels de paiement par email', desc: 'Recevez un email avant chaque échéance de cotisation' },
                  { key: 'emailCotisations', label: 'Confirmations de cotisation', desc: 'Recevez un email à chaque cotisation reçue' },
                  { key: 'emailNouveauxMembres', label: 'Nouveaux membres', desc: 'Soyez notifié quand un nouveau membre rejoint une tontine' },
                  { key: 'smsRappels', label: 'Rappels par SMS', desc: 'Recevez un SMS avant chaque échéance de cotisation' },
                ].map((item) => (
                  <label key={item.key} className="flex items-start gap-3 rounded-xl border border-gray-100 p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                    <input type="checkbox" checked={notifPrefs[item.key]}
                      onChange={(e) => setNotifPrefs({ ...notifPrefs, [item.key]: e.target.checked })}
                      className="mt-0.5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              <div className="flex justify-end pt-2">
                <button type="submit" className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
                  Enregistrer
                </button>
              </div>
            </form>
          )}

          {onglet === 'securite' && (
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 space-y-5">
              <h3 className="text-lg font-semibold text-gray-900">Sécurité du compte</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Ancien mot de passe</label>
                  <input type="password" placeholder="Entrez votre ancien mot de passe"
                    className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Nouveau mot de passe</label>
                  <input type="password" placeholder="Entrez un nouveau mot de passe"
                    className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirmer le nouveau mot de passe</label>
                  <input type="password" placeholder="Confirmez le nouveau mot de passe"
                    className="w-full rounded-xl border border-gray-300 py-2.5 px-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none" />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button onClick={() => toast.success('Mot de passe mis à jour !')}
                  className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
                  Changer le mot de passe
                </button>
              </div>
            </div>
          )}

          {onglet === 'apparence' && (
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 space-y-5">
              <h3 className="text-lg font-semibold text-gray-900">Apparence</h3>
              <p className="text-sm text-gray-500">Les options d&apos;apparence seront bientôt disponibles (thème sombre, couleurs personnalisées, etc.)</p>
              <div className="flex gap-4">
                <div className="flex-1 rounded-xl border-2 border-emerald-500 p-4 text-center cursor-pointer">
                  <div className="h-20 rounded-lg bg-white border border-gray-200 mb-2" />
                  <p className="text-sm font-medium text-gray-900">Clair</p>
                </div>
                <div className="flex-1 rounded-xl border border-gray-200 p-4 text-center cursor-pointer opacity-50">
                  <div className="h-20 rounded-lg bg-gray-900 mb-2" />
                  <p className="text-sm font-medium text-gray-900">Sombre (bientôt)</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
