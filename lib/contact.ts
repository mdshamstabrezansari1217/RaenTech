export const contactEmail = 'mdshamstabrezansari1217@gmail.com';
export const contactPhone = '6204102421';
export const contactEmailHref = `mailto:${contactEmail}`;
export const contactPhoneHref = `tel:+91${contactPhone}`;
export const contactWhatsAppHref = `https://wa.me/91${contactPhone}`;

export function projectInquiryHref({
  name,
  email,
  phone,
  service,
  message,
}: {
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
}) {
  const subject = service ? `Project inquiry: ${service}` : 'Project inquiry';
  const details = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    service && `Service: ${service}`,
  ].filter(Boolean);
  const body = `${details.join('\n')}\n\n${message}`;
  return `${contactEmailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
