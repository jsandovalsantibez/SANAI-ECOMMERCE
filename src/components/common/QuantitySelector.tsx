import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

export function QuantitySelector({ value, onChange, className }: QuantitySelectorProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-slate-300 bg-white px-2 py-1 shadow-sm',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        className="rounded-full p-1 text-slate-600 transition hover:bg-slate-100"
        aria-label="Disminuir cantidad"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="min-w-8 text-center text-sm font-semibold text-slate-800">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(99, value + 1))}
        className="rounded-full p-1 text-slate-600 transition hover:bg-slate-100"
        aria-label="Aumentar cantidad"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
