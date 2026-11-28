/**
 * MOCK BOOKING API & WHATSAPP REDIRECT SERVICE
 * Simulates a robust backend submission layer with localStorage persistence.
 */

const STORAGE_KEY = 'quantan_booking_leads';
const WHATSAPP_NUMBER = '918805270104';

export const validateIndianPhone = (phone) => {
  // Allow formats like: +91 8805270104, 8805270104, 08805270104
  const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
  const match = cleaned.match(/^(?:91|0)?([6-9]\d{9})$/);
  return match ? match[1] : null;
};

export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validatePincode = (pincode) => {
  return /^[1-9][0-9]{5}$/.test(pincode.trim());
};

export const submitBookingLead = async (data) => {
  // Simulate network latency (400ms - 800ms)
  await new Promise((resolve) => setTimeout(resolve, 600));

  const bookingId = `QNT-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

  const record = {
    bookingId,
    timestamp: new Date().toISOString(),
    status: 'received',
    ...data,
  };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    existing.unshift(record);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 50)));
  } catch (e) {
    console.warn('LocalStorage error saving booking lead:', e);
  }

  return {
    success: true,
    bookingId,
    message: 'Booking request registered successfully. Our kiosk deployment specialist will call you.',
    data: record,
  };
};

export const generateWhatsAppLink = ({
  modelName = 'Quantan Pro',
  quantity = 1,
  city = '',
  name = '',
  locationType = 'College / Hostel',
}) => {
  const greeting = `Hello Quantan Team! I am interested in purchasing/booking a Quantan kiosk.`;
  const details = [
    greeting,
    ``,
    `📋 *Booking Details:*`,
    `• *Model:* ${modelName}`,
    `• *Quantity:* ${quantity} unit(s)`,
    locationType ? `• *Location Type:* ${locationType}` : null,
    city ? `• *City:* ${city}` : null,
    name ? `• *Contact Person:* ${name}` : null,
    ``,
    `Please share the commercial quotation, delivery timeline, and partner onboarding steps.`,
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`;
};

export const getDirectWhatsAppUrl = (customText) => {
  const text = customText || `Hello Quantan team! I want to know more about India's Print ATM kiosk.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};
