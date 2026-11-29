import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';

const variants = {
  primary:
    'bg-[#facc15] hover:bg-[#fde047] text-[#050c26] font-extrabold shadow-[0_6px_24px_rgba(250,204,21,0.35)] hover:-translate-y-0.5',
  gradient:
    'bg-gradient-to-r from-[#2ee8b7] to-[#38bdf8] hover:brightness-110 text-[#050c26] font-extrabold shadow-lg shadow-[#2ee8b7]/25',
  outline:
    'border border-blue-400/35 bg-[#0b1a4d]/70 hover:border-[#2ee8b7]/70 hover:bg-[#102466] text-white font-semibold backdrop-blur-md',
  edu:
    'bg-[#facc15] hover:bg-[#fde047] text-[#050c26] font-extrabold shadow-lg shadow-[#facc15]/25',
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
    lg: 'px-7 py-3.5 text-base gap-2.5',
  }[size];

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source, detail)}
      className={`inline-flex items-center justify-center rounded-xl transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2ee8b7] ${variants[variant]} ${sizeClasses} ${className}`}
    >
      {showIcon && <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />}
      <span>{children}</span>
    </a>
  );
}
