export function Button({ children, variant = 'primary', size = 'md', loading, ...props }) {
  const base = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors disabled:opacity-50';
  const variants = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    ghost: 'bg-transparent text-slate-300 hover:bg-slate-700',
    outline: 'border border-slate-600 text-slate-300 hover:bg-slate-700',
  };
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2 text-sm', lg: 'px-5 py-2.5' };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]}`} disabled={loading} {...props}>
      {loading ? 'Loading...' : children}
    </button>
  );
}

export function Input({ label, error, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm text-slate-400">{label}</label>}
      <input
        className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
        {...props}
      />
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}

export function Badge({ level }) {
  const colors = {
    INFO: 'bg-sky-900 text-sky-300',
    WARN: 'bg-yellow-900 text-yellow-300',
    ERROR: 'bg-red-900 text-red-300',
  };
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded ${colors[level] || 'bg-slate-700 text-slate-300'}`}>
      {level}
    </span>
  );
}

export function Card({ children, className = '' }) {
  return (
    <div className={`bg-slate-800 border border-slate-700 rounded-xl p-5 ${className}`}>
      {children}
    </div>
  );
}

export function Spinner() {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export function Select({ label, children, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm text-slate-400">{label}</label>}
      <select
        className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
        {...props}
      >
        {children}
      </select>
    </div>
  );
}
