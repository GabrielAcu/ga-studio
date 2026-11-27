import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';

const variants = {
  primary:
    'bg-gradient-to-r from-[#f5b942] to-[#ffd36d] hover:brightness-105 text-[#132635] font-extrabold shadow-[0_4px_0_#b9831e,0_10px_24px_rgba(245,185,66,0.25)] hover:translate-y-[1px]',
  gradient:
    'bg-gradient-to-r from-[#f5b942] to-[#ffe18a] hover:brightness-105 text-[#132635] font-extrabold shadow-lg shadow-amber-500/25',
  outline:
    'border border-[#ffe0a4]/35 bg-[#132635]/75 hover:border-[#ffd36d]/70 hover:bg-[#1b364b] text-[#fffaf0] font-semibold backdrop-blur-md',
  edu:
    'bg-gradient-to-r from-[#ffd36d] to-[#f5b942] hover:brightness-105 text-[#132635] font-extrabold shadow-[0_4px_0_#b9831e]',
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
      className={`inline-flex items-center justify-center rounded-xl transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd36d] ${variants[variant]} ${sizeClasses} ${className}`}
    >
      {showIcon && <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />}
      <span>{children}</span>
    </a>
  );
}
