// =====================================================================
// ABC Cars — central site settings.
// EDIT THESE VALUES with the client's real details. Everything on the
// site reads from here, so you only change them in one place.
// The values below are PLACEHOLDERS matching the approved mockup.
// =====================================================================

export const site = {
  name: "ABC Cars",
  city: "Tiruchirappalli",
  cityShort: "Trichy",
  tagline: "Luxury Cars for Weddings, Events & VIP Occasions in Tiruchirappalli",

  // --- Contact ---
  phoneDisplay: "+91 73737 82636",
  phoneDial: "+917373782636", // tap-to-call (country code, no spaces)
  whatsapp: "917373782636", // country code + number, no "+", no spaces
  email: "abccarstrichy@gmail.com",
  addressLines: [
    "No. 41 & 42, First Floor, Kailash Arcade,",
    "Bhima Nagar, Tiruchirappalli,",
    "Tamil Nadu 620001",
  ],
  address: "No. 41 & 42, Kailash Arcade, Bhima Nagar, Trichy 620001",

  // Default message pre-filled when someone taps WhatsApp
  whatsappMessage:
    "Hi ABC Cars, I'd like to book a luxury car for an event. Please share availability and rates.",
};

// Event service types used in the booking + enquiry forms
export const serviceTypes = [
  "Wedding",
  "Corporate Event",
  "VIP Service",
  "Birthday Party / Celebration",
  "Other Event",
];

export const waLink = (msg: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const telLink = `tel:${site.phoneDial}`;
export const mailLink = `mailto:${site.email}`;
