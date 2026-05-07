import { AlertCircle, CheckCircle2, Info, XCircle, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const variants = {
  info: {
    icon: Info,
    styles: 'bg-blue-50 text-blue-800 border-blue-200',
    iconStyles: 'text-blue-500'
  },
  success: {
    icon: CheckCircle2,
    styles: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    iconStyles: 'text-emerald-500'
  },
  warning: {
    icon: AlertCircle,
    styles: 'bg-amber-50 text-amber-800 border-amber-200',
    iconStyles: 'text-amber-500'
  },
  error: {
    icon: XCircle,
    styles: 'bg-red-50 text-red-800 border-red-200',
    iconStyles: 'text-red-500'
  }
};

export default function Alert({ variant = 'info', title, message, onClose }) {
  const { icon: Icon, styles, iconStyles } = variants[variant];

  return (
    <div className={twMerge('flex gap-3 p-4 border rounded-xl shadow-sm', styles)}>
      <Icon className={twMerge('w-5 h-5 shrink-0', iconStyles)} />
      <div className="flex-1">
        {title && <h4 className="font-semibold text-sm mb-1">{title}</h4>}
        <p className="text-sm opacity-90">{message}</p>
      </div>
      {onClose && (
        <button onClick={onClose} className="p-1 hover:opacity-70 transition-opacity">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
