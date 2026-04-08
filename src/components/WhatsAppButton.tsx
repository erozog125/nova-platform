export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/573054505758"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-4 z-50 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-2xl transition duration-200 hover:scale-[1.03] sm:bottom-8 sm:right-8"
    >
      <span className="text-lg">💬</span>
      <span className="hidden text-sm font-semibold sm:inline">
        Habla con Nova
      </span>
    </a>
  );
}