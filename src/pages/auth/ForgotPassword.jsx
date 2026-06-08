import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EnvelopeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { authService } from '../../services/api';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [chargement, setChargement] = useState(false);
  const [envoye, setEnvoye] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setChargement(true);
    try {
      await authService.forgotPassword(email);
      setEnvoye(true);
      toast.success('Email de réinitialisation envoyé !');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold text-lg">T</div>
          <span className="text-xl font-bold text-gray-900">TontineSaaS</span>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-sm border border-gray-100">
          {envoye ? (
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <EnvelopeIcon className="h-8 w-8 text-emerald-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Email envoyé !</h1>
              <p className="text-gray-500 mb-6">
                Un email de réinitialisation a été envoyé à <strong>{email}</strong>. Vérifiez votre boîte de réception.
              </p>
              <Link to="/connexion" className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700">
                <ArrowLeftIcon className="h-4 w-4" /> Retour à la connexion
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Mot de passe oublié ?</h1>
              <p className="text-gray-500 mb-6">Entrez votre email et nous vous enverrons un lien de réinitialisation.</p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Adresse email</label>
                  <div className="relative">
                    <EnvelopeIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email.com"
                      className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all" />
                  </div>
                </div>
                <button type="submit" disabled={chargement}
                  className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-500/30 transition-all disabled:opacity-50">
                  {chargement ? 'Envoi en cours...' : 'Envoyer le lien'}
                </button>
              </form>
              <p className="mt-6 text-center">
                <Link to="/connexion" className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700">
                  <ArrowLeftIcon className="h-4 w-4" /> Retour à la connexion
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
