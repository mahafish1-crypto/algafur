export type DocumentBorderStyle = "ROYAL_ARCH" | "DOUBLE_GOLD" | "MINIMAL";
export type DocumentLogoScale = "SM" | "MD" | "LG";

export interface DocumentTemplateConfig {
  primaryColor: string;
  accentColor: string;
  bgColor: string;
  borderStyle: DocumentBorderStyle;
  showTagline: boolean;
  taglineText: string;
  quotationTitle: string;
  invoiceTitle: string;
  logoScale: DocumentLogoScale;
  showWatermark: boolean;
  showPaymentMode: boolean;
  showPassportCol: boolean;
  showContactCol: boolean;
  padMinimumRows: boolean;
  minRowCount: number;
  showBankDetails: boolean;
  showDirectorSignature: boolean;
  signatoryName: string;
  signatoryPhone: string;
  signatureLabel: string;
  termsNote: string;
  showBottomAddressBar: boolean;
  defaultIncludeAnnex: boolean;
  annexShowHotels: boolean;
  annexShowGuides: boolean;
  annexShowZiyarat: boolean;
  annexShowInclusions: boolean;
  annexShowItinerary: boolean;
}

export const DEFAULT_DOCUMENT_CONFIG: DocumentTemplateConfig = {
  primaryColor: "#0A2240",
  accentColor: "#C89D3C",
  bgColor: "#FAF3E0",
  borderStyle: "ROYAL_ARCH",
  showTagline: true,
  taglineText: "एक सफर जिंदगी में तबदीली लानेवाला... इंशाअल्लाह",
  quotationTitle: "QUOTATION / ESTIMATE",
  invoiceTitle: "BOOKING RECEIPT / INVOICE",
  logoScale: "MD",
  showWatermark: true,
  showPaymentMode: true,
  showPassportCol: true,
  showContactCol: true,
  padMinimumRows: true,
  minRowCount: 8,
  showBankDetails: true,
  showDirectorSignature: true,
  signatoryName: "DR. MUDASSEER RAFIK SAYYED",
  signatoryPhone: "8793939393",
  signatureLabel: "Authorised Signature",
  termsNote: "Subject to airline fare & Saudi visa slot availability at the time of booking.",
  showBottomAddressBar: true,
  defaultIncludeAnnex: true,
  annexShowHotels: true,
  annexShowGuides: true,
  annexShowZiyarat: true,
  annexShowInclusions: true,
  annexShowItinerary: true,
};

export const DOCUMENT_THEME_PRESETS = [
  {
    id: "royal_navy",
    label: "Royal Navy & Gold",
    primaryColor: "#0A2240",
    accentColor: "#C89D3C",
    bgColor: "#FAF3E0",
  },
  {
    id: "haramain_emerald",
    label: "Haramain Emerald & Gold",
    primaryColor: "#0B3B2C",
    accentColor: "#D4AF37",
    bgColor: "#FAF7F0",
  },
  {
    id: "classic_white",
    label: "Classic Clean White",
    primaryColor: "#0A2240",
    accentColor: "#C89D3C",
    bgColor: "#FFFFFF",
  },
  {
    id: "royal_maroon",
    label: "Royal Maroon & Gold",
    primaryColor: "#4A0E1C",
    accentColor: "#C89D3C",
    bgColor: "#FDF7F2",
  },
] as const;

export function resolveDocumentConfig(
  siteSettings?: Record<string, string>,
  overrideConfig?: Partial<DocumentTemplateConfig> | null
): DocumentTemplateConfig {
  let parsedJson: Partial<DocumentTemplateConfig> = {};
  if (siteSettings?.document_config_json) {
    try {
      const raw = JSON.parse(siteSettings.document_config_json);
      if (raw && typeof raw === "object") {
        parsedJson = raw;
      }
    } catch {}
  }

  return {
    ...DEFAULT_DOCUMENT_CONFIG,
    ...(siteSettings?.document_primary_color
      ? { primaryColor: siteSettings.document_primary_color }
      : {}),
    ...(siteSettings?.document_accent_color
      ? { accentColor: siteSettings.document_accent_color }
      : {}),
    ...(siteSettings?.document_bg_color
      ? { bgColor: siteSettings.document_bg_color }
      : {}),
    ...parsedJson,
    ...(overrideConfig || {}),
  };
}
