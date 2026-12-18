export interface ProjectInquiryData {
  name: string;
  company?: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
}

export function getWhatsAppNumber(): string {
  return process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+919876543210";
}

export function generateWhatsAppLink(data: ProjectInquiryData): string {
  const number = getWhatsAppNumber().replace(/[^0-9]/g, "");
  
  const text = `*New Project Inquiry — NEXORA STUDIO*
----------------------------------------
*Client:* ${data.name}
${data.company ? `*Company:* ${data.company}\n` : ""}*Email:* ${data.email}
*Phone:* ${data.phone}
*Service Required:* ${data.service}
*Budget Range:* ${data.budget}

*Project Brief:*
${data.description}
----------------------------------------
_Submitted via nexorastudio.com_`;

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
