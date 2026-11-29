
export default function WhatsAppButton({
  phone,
  message = "Hello! I would like to enquire about your interior design services.",
}) {
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 font-heading text-sm font-bold text-surface transition-all duration-300 hover:-translate-y-1 hover:bg-burgundy"
    >
      WhatsApp Us <span aria-hidden="true">↗</span>
    </a>
  );
}
