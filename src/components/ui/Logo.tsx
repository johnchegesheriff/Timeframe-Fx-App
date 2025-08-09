import { BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link to="/" className="flex items-center">
      <span className="flex items-center justify-center rounded-md bg-primary-600 p-1.5 text-white">
        <BarChart3 size={20} />
      </span>
      <span className={cn('ml-2 text-xl font-bold', className)}>Timeframe-Fx</span>
    </Link>
  );
}