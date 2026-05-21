export default function Badge({ texte, variante = 'default' }) {
  const variantes = {
    default: 'bg-gray-100 text-gray-700',
    succes: 'bg-emerald-100 text-emerald-700',
    alerte: 'bg-amber-100 text-amber-700',
    danger: 'bg-rose-100 text-rose-700',
    info: 'bg-blue-100 text-blue-700',
    violet: 'bg-violet-100 text-violet-700',
  };

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variantes[variante]}`}>
      {texte}
    </span>
  );
}
