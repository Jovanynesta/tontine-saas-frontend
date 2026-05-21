import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, Legend } from 'recharts';
import { chartDataContributions, chartDataMembres, tontines, contributions } from '../../data/mockData';

const COLORS = ['#059669', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'];

export default function Reports() {
  const formatMontant = (n) => new Intl.NumberFormat('fr-FR').format(n) + ' XAF';

  const tontineParStatut = [
    { nom: 'Actives', valeur: tontines.filter((t) => t.statut === 'active').length },
    { nom: 'En attente', valeur: tontines.filter((t) => t.statut === 'en_attente').length },
    { nom: 'Terminées', valeur: tontines.filter((t) => t.statut === 'terminee').length },
  ];

  const contribParStatut = [
    { nom: 'Payées', valeur: contributions.filter((c) => c.statut === 'payee').length },
    { nom: 'En retard', valeur: contributions.filter((c) => c.statut === 'en_retard').length },
    { nom: 'En attente', valeur: contributions.filter((c) => c.statut === 'en_attente').length },
  ];

  const totalCollecte = tontines.reduce((acc, t) => acc + t.totalCollecte, 0);
  const tauxPaiement = Math.round((contributions.filter((c) => c.statut === 'payee').length / contributions.length) * 100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Rapports & Statistiques</h1>
        <p className="text-sm text-gray-500 mt-1">Analyse détaillée de vos tontines</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-5 text-white">
          <p className="text-sm text-emerald-100">Total collecté</p>
          <p className="text-2xl font-bold mt-1">{formatMontant(totalCollecte)}</p>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 p-5 text-white">
          <p className="text-sm text-blue-100">Tontines actives</p>
          <p className="text-2xl font-bold mt-1">{tontines.filter((t) => t.statut === 'active').length}</p>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 p-5 text-white">
          <p className="text-sm text-violet-100">Taux de paiement</p>
          <p className="text-2xl font-bold mt-1">{tauxPaiement}%</p>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 p-5 text-white">
          <p className="text-sm text-amber-100">Total cotisations</p>
          <p className="text-2xl font-bold mt-1">{contributions.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des cotisations</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartDataContributions}>
              <defs>
                <linearGradient id="colorMontantReport" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip formatter={(v) => formatMontant(v)} />
              <Area type="monotone" dataKey="montant" stroke="#059669" strokeWidth={2} fill="url(#colorMontantReport)" name="Montant" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Membres actifs vs inactifs</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartDataMembres}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mois" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="actifs" fill="#059669" radius={[4, 4, 0, 0]} name="Actifs" />
              <Bar dataKey="inactifs" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Inactifs" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition des tontines</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={tontineParStatut} dataKey="valeur" nameKey="nom" cx="50%" cy="50%" outerRadius={100} label={({ nom, valeur }) => `${nom}: ${valeur}`}>
                {tontineParStatut.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Statut des cotisations</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={contribParStatut} dataKey="valeur" nameKey="nom" cx="50%" cy="50%" innerRadius={60} outerRadius={100} label={({ nom, valeur }) => `${nom}: ${valeur}`}>
                {contribParStatut.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
