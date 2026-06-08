export default function LoadingSpinner({ size = 'md', text = 'Chargement...' }) {
  const sizes = {
    sm: 'h-6 w-6 border-2',
    md: 'h-10 w-10 border-3',
    lg: 'h-16 w-16 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className={`${sizes[size]} animate-spin rounded-full border-emerald-200 border-t-emerald-600`} />
      {text && <p className="mt-4 text-sm text-gray-500">{text}</p>}
    </div>
  );
}
