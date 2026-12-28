import { SALON_INFO } from '../data/salon';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppFloat() {
  return (
    <a
      href={SALON_INFO.generalWhatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book on WhatsApp"
      title="Book on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform duration-150 hover:scale-105 hover:bg-[#1FB858] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827]"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
