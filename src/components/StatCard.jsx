export default function StatCard({ titre, valeur, icone: Icone, couleur = 'emerald', sousTitre }) {
  const couleurs = {
    emerald: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600',
    rose: 'bg-rose-50 text-rose-600',
    violet: 'bg-violet-50 text-violet-600',
    cyan: 'bg-cyan-50 text-cyan-600',
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{titre}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{valeur}</p>
          {sousTitre && <p className="mt-1 text-sm text-gray-400">{sousTitre}</p>}
        </div>
        {Icone && (
          <div className={`rounded-xl p-3 ${couleurs[couleur]}`}>
            <Icone className="h-7 w-7" />
          </div>
        )}
      </div>
    </div>
  );
}
