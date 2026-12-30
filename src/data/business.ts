export const BUSINESS = {
  name: "VN Tech Solutions",
  tagline: "Smart Technology... Smarter Support...",
  proprietor: "V. Naresh",
  primaryPhone: "8106739095",
  secondaryPhone: "7075839095",
  email: "nareshvaddeboina2@gmail.com",
  address:
    "6-131, Ajay Nagar Colony Main Road, Near Masjid, Penamaluru Bus Stand, Vijayawada – 521139",
  shortLocation: "Penamaluru Bus Stand, Vijayawada – 521139",
  hours: "Monday – Saturday: 9:30 AM – 8:00 PM | Sunday: By Prior Appointment",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "918106739095",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=6-131+Ajay+Nagar+Colony+Main+Road+Near+Masjid+Penamaluru+Bus+Stand+Vijayawada+521139",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Penamaluru%20Bus%20Stand%2C%20Vijayawada%20521139&t=&z=15&ie=UTF8&iwloc=&output=embed",
};

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message ||
      "Hello VN Tech Solutions, I would like to enquire about your products/services."
  );
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}
