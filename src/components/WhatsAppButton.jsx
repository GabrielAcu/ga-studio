import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';

const variants = {
  primary:
    'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-semibold shadow-lg shadow-red-600/30',
  gradient:
    'bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:brightness-110 text-white font-semibold shadow-lg shadow-rose-600/25',
  outline:
    'border border-white/18 bg-white/6 hover:border-rose-500/50 hover:bg-rose-500/10 text-white font-medium backdrop-blur-md',
  edu:
    'bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-semibold shadow-lg shadow-amber-500/25',
};

export default function WhatsAppButton({
  message,
  source = 'general',
  detail = '',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  showIcon = true,
}) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-5 py-3 text-sm sm:text-base gap-2.5',
    lg: 'px-6 py-3.5 text-base gap-2.5',
  }[size];

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source, detail)}
      className={`inline-flex items-center justify-center rounded-xl transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/70 ${variants[variant]} ${sizeClasses} ${className}`}
    >
      {showIcon && <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />}
      <span>{children}</span>
    </a>
  );
}
