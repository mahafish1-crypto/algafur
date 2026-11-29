"use client";

import React, { useState } from "react";
import {
  Palette,
  RotateCcw,
  Save,
  CheckCircle2,
  Eye,
  Upload,
  Trash2,
  Loader2,
} from "lucide-react";
import AlGafurDocumentTemplate from "@/components/print/AlGafurDocumentTemplate";
import {
  DEFAULT_DOCUMENT_CONFIG,
  DOCUMENT_THEME_PRESETS,
  DocumentBorderStyle,
  DocumentLogoScale,
  DocumentTemplateConfig,
  resolveDocumentConfig,
} from "@/lib/document-config";
import type { PackageSnapshotData } from "@/lib/package-snapshot";

interface DocumentCustomizerStudioProps {
  siteSettings: Record<string, string>;
  onUpdateSettings: (updates: Record<string, string>) => void;
  onOpenSignaturePicker: () => void;
}

const SAMPLE_PACKAGE_SNAPSHOT: PackageSnapshotData = {
  name: "Umrah Platinum Package (15 Days)",
  type: "UMRAH",
  durationDays: 15,
  makkahNights: 8,
  madinahNights: 7,
  makkahHotelName: "Swissotel Clock Tower / Diyafa Jamal",
  makkahStars: 5,
  makkahDistance: "100m Courtyard Facing",
  madinahHotelName: "Anwar Al Madinah / Ilaf Kuba",
  madinahStars: 5,
  madinahDistance: "50m Bab As-Salam",
  airline: "Saudi Airlines",
  flightType: "DIRECT",
  departureCity: "Mumbai",
  departureAirport: "BOM",
  arrivalAirport: "JED",
  baggage: "2x23kg + 7kg cabin",
  mealPlan: "Indian Buffet (3x Daily)",
  inclusions: [
    "Direct Return Airfare (BOM - JED)",
    "Saudi Umrah Visa & Medical Insurance",
    "5-Star Near-Haram Hotel Stays",
    "3-Times Daily Indian / Hyderabadi Buffet",
    "Luxury AC Bus Transfers & Guided Ziyarat",
    "5L Complimentary Zamzam",
  ],
  exclusions: [
    "Personal Laundry & Room Service",
    "Excess Airline Baggage Charges",
    "Private Wheelchair Attendant Fees",
  ],
  makkahZiyarat: ["Jabal Al-Noor (Ghar-e-Hira)", "Jabal Thawr", "Mina, Arafat & Muzdalifah"],
  madinahZiyarat: ["Masjid Quba", "Masjid Qiblatain", "Jabal Uhud"],
  guides: [
    { name: "Hafiz Asrar Sahab (S.B.)", role: "Religious Director" },
    { name: "Hafiz Sameer Madani", role: "Senior Spiritual Guide" },
  ],
  showItinerary: true,
  itineraries: [
    { dayNumber: 1, title: "Mumbai to Jeddah & Makkah Arrival", location: "Makkah" },
    { dayNumber: 2, title: "First Umrah & Haram Prayers", location: "Masjid Al-Haram" },
    { dayNumber: 4, title: "Makkah Historical Ziyarat Tour", location: "Makkah" },
    { dayNumber: 9, title: "Transfer to Madinah Al-Munawwarah", location: "Madinah" },
    { dayNumber: 11, title: "Madinah Ziyarat & Uhud", location: "Madinah" },
    { dayNumber: 15, title: "Return Flight to Mumbai", location: "BOM" },
  ],
};

export default function DocumentCustomizerStudio({
  siteSettings,
  onUpdateSettings,
  onOpenSignaturePicker,
}: DocumentCustomizerStudioProps) {
  const [config, setConfig] = useState<DocumentTemplateConfig>(() =>
    resolveDocumentConfig(siteSettings)
  );
  const [previewMode, setPreviewMode] = useState<"QUOTATION" | "INVOICE">("INVOICE");
  const [previewPage, setPreviewPage] = useState<1 | 2>(1);
  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const updateField = <K extends keyof DocumentTemplateConfig>(
    key: K,
    val: DocumentTemplateConfig[K]
  ) => {
    setConfig((prev) => {
      const next = { ...prev, [key]: val };
      onUpdateSettings({
        document_config_json: JSON.stringify(next),
        document_primary_color: next.primaryColor,
        document_accent_color: next.accentColor,
        document_bg_color: next.bgColor,
      });
      return next;
    });
  };

  const applyPreset = (preset: (typeof DOCUMENT_THEME_PRESETS)[number]) => {
    setConfig((prev) => {
      const next = {
        ...prev,
        primaryColor: preset.primaryColor,
        accentColor: preset.accentColor,
        bgColor: preset.bgColor,
      };
      onUpdateSettings({
        document_config_json: JSON.stringify(next),
        document_primary_color: next.primaryColor,
        document_accent_color: next.accentColor,
        document_bg_color: next.bgColor,
      });
      return next;
    });
  };

  const handleReset = () => {
    setConfig(DEFAULT_DOCUMENT_CONFIG);
    onUpdateSettings({
      document_config_json: JSON.stringify(DEFAULT_DOCUMENT_CONFIG),
      document_primary_color: DEFAULT_DOCUMENT_CONFIG.primaryColor,
      document_accent_color: DEFAULT_DOCUMENT_CONFIG.accentColor,
      document_bg_color: DEFAULT_DOCUMENT_CONFIG.bgColor,
    });
  };

  const handleSaveDesign = async () => {
    setSaving(true);
    setSavedBanner(false);
    try {
      const payload = {
        ...siteSettings,
        document_config_json: JSON.stringify(config),
        document_primary_color: config.primaryColor,
        document_accent_color: config.accentColor,
        document_bg_color: config.bgColor,
      };
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to save document design");
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 3000);
    } catch (err: any) {
      alert(err.message || "Error saving document design");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Studio Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Palette className="w-5 h-5 text-emerald-800" />
            Bill &amp; Quotation Visual Template Customizer
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Live A4 Studio: Customize theme colors, borders, watermark, table columns, signature, and Page-2 brochure toggles.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Official Default
          </button>
          <button
            type="button"
            onClick={handleSaveDesign}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-xs disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : savedBanner ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            {saving ? "Saving..." : savedBanner ? "Design Saved!" : "Save Design"}
          </button>
        </div>
      </div>

      {/* Split-Screen Studio */}
      <div className="flex flex-col xl:flex-row gap-6 items-start">
        {/* Left Control Panel */}
        <div className="w-full xl:w-[410px] shrink-0 space-y-4 text-xs">
          {/* 1. Theme & Frame Presets */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
            <h3 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              1. Theme &amp; Frame Presets
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {DOCUMENT_THEME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold text-left transition-all hover:scale-[1.01]"
                  style={{
                    backgroundColor: preset.primaryColor,
                    color: "#F3D57F",
                    borderColor: preset.accentColor,
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <div>
                <span className="block text-[10px] font-semibold text-slate-600 mb-1">
                  Primary
                </span>
                <input
                  type="color"
                  value={config.primaryColor}
                  onChange={(e) => updateField("primaryColor", e.target.value)}
                  className="w-full h-8 rounded border border-slate-300 cursor-pointer"
                />
              </div>
              <div>
                <span className="block text-[10px] font-semibold text-slate-600 mb-1">
                  Accent Gold
                </span>
                <input
                  type="color"
                  value={config.accentColor}
                  onChange={(e) => updateField("accentColor", e.target.value)}
                  className="w-full h-8 rounded border border-slate-300 cursor-pointer"
                />
              </div>
              <div>
                <span className="block text-[10px] font-semibold text-slate-600 mb-1">
                  Paper Bg
                </span>
                <input
                  type="color"
                  value={config.bgColor}
                  onChange={(e) => updateField("bgColor", e.target.value)}
                  className="w-full h-8 rounded border border-slate-300 cursor-pointer"
                />
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-semibold text-slate-600 mb-1">
                Border Style
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {(["ROYAL_ARCH", "DOUBLE_GOLD", "MINIMAL"] as DocumentBorderStyle[]).map(
                  (style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => updateField("borderStyle", style)}
                      className={`py-1.5 px-2 rounded-lg border text-[10px] font-bold ${
                        config.borderStyle === style
                          ? "bg-emerald-800 text-white border-emerald-800"
                          : "bg-white text-slate-700 border-slate-300"
                      }`}
                    >
                      {style.replace("_", " ")}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* 2. Header, Logo & Watermark */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
            <h3 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              2. Header, Logo &amp; Watermark
            </h3>
            <div className="flex items-center justify-between">
              <label className="font-semibold text-slate-700">Show Top Tagline Pill</label>
              <input
                type="checkbox"
                checked={config.showTagline}
                onChange={(e) => updateField("showTagline", e.target.checked)}
                className="rounded border-slate-300 text-emerald-700"
              />
            </div>
            {config.showTagline && (
              <input
                type="text"
                value={config.taglineText}
                onChange={(e) => updateField("taglineText", e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900"
              />
            )}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="block text-[10px] text-slate-600 mb-0.5">
                  Quotation Title
                </span>
                <input
                  type="text"
                  value={config.quotationTitle}
                  onChange={(e) => updateField("quotationTitle", e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900"
                />
              </div>
              <div>
                <span className="block text-[10px] text-slate-600 mb-0.5">
                  Invoice Title
                </span>
                <input
                  type="text"
                  value={config.invoiceTitle}
                  onChange={(e) => updateField("invoiceTitle", e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900"
                />
              </div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="font-semibold text-slate-700">Logo Size</span>
              <div className="flex gap-1">
                {(["SM", "MD", "LG"] as DocumentLogoScale[]).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => updateField("logoScale", sc)}
                    className={`px-2.5 py-1 rounded border text-[10px] font-bold ${
                      config.logoScale === sc
                        ? "bg-emerald-800 text-white border-emerald-800"
                        : "bg-white text-slate-700 border-slate-300"
                    }`}
                  >
                    {sc}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="font-semibold text-slate-700">Show AL-GAFUR Watermark</label>
              <input
                type="checkbox"
                checked={config.showWatermark}
                onChange={(e) => updateField("showWatermark", e.target.checked)}
                className="rounded border-slate-300 text-emerald-700"
              />
            </div>
          </div>

          {/* 3. Columns & Rows Toggles */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
            <h3 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              3. Columns &amp; Rows
            </h3>
            {[
              { key: "showPaymentMode" as const, label: "Show Payment Mode Checkboxes" },
              { key: "showPassportCol" as const, label: "Show Passport No Column (Invoice)" },
              { key: "showContactCol" as const, label: "Show Contact No Column (Invoice)" },
              { key: "padMinimumRows" as const, label: "Pad Receipt to 8 Clean Rows" },
            ].map((item) => (
              <label key={item.key} className="flex items-center justify-between cursor-pointer">
                <span className="font-medium text-slate-700">{item.label}</span>
                <input
                  type="checkbox"
                  checked={config[item.key]}
                  onChange={(e) => updateField(item.key, e.target.checked)}
                  className="rounded border-slate-300 text-emerald-700"
                />
              </label>
            ))}
          </div>

          {/* 4. Bank, Signature & Terms */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
            <h3 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              4. Bank, Signature &amp; Terms
            </h3>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-medium text-slate-700">Show Bank Details Box</span>
              <input
                type="checkbox"
                checked={config.showBankDetails}
                onChange={(e) => updateField("showBankDetails", e.target.checked)}
                className="rounded border-slate-300 text-emerald-700"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-medium text-slate-700">Show Director Signature Block</span>
              <input
                type="checkbox"
                checked={config.showDirectorSignature}
                onChange={(e) => updateField("showDirectorSignature", e.target.checked)}
                className="rounded border-slate-300 text-emerald-700"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-medium text-slate-700">Show Bottom Navy Address Bar</span>
              <input
                type="checkbox"
                checked={config.showBottomAddressBar}
                onChange={(e) => updateField("showBottomAddressBar", e.target.checked)}
                className="rounded border-slate-300 text-emerald-700"
              />
            </label>

            <div className="pt-1 flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenSignaturePicker}
                className="flex-1 py-1.5 px-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-[11px] flex items-center justify-center gap-1"
              >
                <Upload className="w-3 h-3" />
                {siteSettings.director_signature_url ? "Replace Signature PNG" : "Upload Signature PNG"}
              </button>
              {siteSettings.director_signature_url && (
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ director_signature_url: "" })}
                  className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={config.signatoryName}
                onChange={(e) => updateField("signatoryName", e.target.value)}
                placeholder="Signatory Name"
                className="rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 font-semibold"
              />
              <input
                type="text"
                value={config.signatoryPhone}
                onChange={(e) => updateField("signatoryPhone", e.target.value)}
                placeholder="Helpline Phone"
                className="rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 font-mono"
              />
            </div>
            <input
              type="text"
              value={config.termsNote}
              onChange={(e) => updateField("termsNote", e.target.value)}
              placeholder="Default Terms Note"
              className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900"
            />
          </div>

          {/* 5. Page 2 Package Annexure Controls */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
            <h3 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              5. Page 2 Package Brochure Controls
            </h3>
            {[
              { key: "defaultIncludeAnnex" as const, label: "Include Page 2 by Default" },
              { key: "annexShowHotels" as const, label: "Show Makkah & Madinah Hotels" },
              { key: "annexShowGuides" as const, label: "Show Spiritual Guides" },
              { key: "annexShowZiyarat" as const, label: "Show Ziyarat Landmarks" },
              { key: "annexShowInclusions" as const, label: "Show Inclusions & Exclusions" },
              { key: "annexShowItinerary" as const, label: "Show Day-by-Day Itinerary" },
            ].map((item) => (
              <label key={item.key} className="flex items-center justify-between cursor-pointer">
                <span className="font-medium text-slate-700">{item.label}</span>
                <input
                  type="checkbox"
                  checked={config[item.key]}
                  onChange={(e) => updateField(item.key, e.target.checked)}
                  className="rounded border-slate-300 text-emerald-700"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Right Live Preview Panel */}
        <div className="flex-1 w-full bg-slate-100 rounded-2xl border border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setPreviewMode("INVOICE")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 ${
                  previewMode === "INVOICE"
                    ? "bg-[#0A2240] text-[#F3D57F]"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Invoice Receipt Preview
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("QUOTATION")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 ${
                  previewMode === "QUOTATION"
                    ? "bg-[#0A2240] text-[#F3D57F]"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Quotation Preview
              </button>
            </div>

            <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setPreviewPage(1)}
                className={`px-3 py-1 rounded-lg ${
                  previewPage === 1 ? "bg-emerald-800 text-white" : "text-slate-600"
                }`}
              >
                Page 1 (Bill/Quote)
              </button>
              <button
                type="button"
                onClick={() => setPreviewPage(2)}
                className={`px-3 py-1 rounded-lg ${
                  previewPage === 2 ? "bg-emerald-800 text-white" : "text-slate-600"
                }`}
              >
                Page 2 (Brochure)
              </button>
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="origin-top scale-[0.88] sm:scale-100">
              {previewPage === 1 ? (
                <AlGafurDocumentTemplate
                  mode={previewMode}
                  documentNumber={
                    previewMode === "INVOICE" ? "ALI-2026-00105" : "QT-2026-0105"
                  }
                  dateLabel="29 Nov 2026"
                  validUntilLabel="06 Dec 2026"
                  customerName="Haji Abdul Rehman Shaikh"
                  customerPhone="+91 98220 12345"
                  customerCity="Pune"
                  packageName="Umrah Platinum Package (15 Days)"
                  staySplit="8N Makkah / 7N Madinah"
                  airlines="Saudi Airlines (Direct)"
                  departure="Mumbai (BOM)"
                  arrival="Jeddah (JED)"
                  days={15}
                  paymentMode="BANK_TRANSFER"
                  pilgrimRows={[
                    {
                      srNo: 1,
                      name: "Haji Abdul Rehman Shaikh",
                      passportNo: "Z4829104",
                      contactNo: "9822012345",
                      amount: 120000,
                    },
                    {
                      srNo: 2,
                      name: "Fatima Abdul Rehman Shaikh",
                      passportNo: "Z4829105",
                      contactNo: "9822012346",
                      amount: 120000,
                    },
                  ]}
                  quotationRows={[
                    {
                      srNo: 1,
                      description: "Adults (QUAD Sharing)",
                      occupancy: "QUAD",
                      count: 2,
                      rate: 120000,
                      amount: 240000,
                    },
                    {
                      srNo: 2,
                      description: "Child with Bed (2–11 yrs)",
                      occupancy: "With Bed",
                      count: 1,
                      rate: 95000,
                      amount: 95000,
                    },
                  ]}
                  subtotal={previewMode === "INVOICE" ? 240000 : 335000}
                  discountAmount={10000}
                  discountReason="Family Group Discount"
                  totalBillAmount={previewMode === "INVOICE" ? 230000 : 325000}
                  advanceAmount={50000}
                  paidAmount={100000}
                  remainingAmount={previewMode === "INVOICE" ? 130000 : 275000}
                  packageSnapshot={SAMPLE_PACKAGE_SNAPSHOT}
                  includePackageAnnex={false}
                  siteSettings={siteSettings}
                  overrideConfig={config}
                />
              ) : (
                <AlGafurDocumentTemplate
                  mode={previewMode}
                  documentNumber={
                    previewMode === "INVOICE" ? "ALI-2026-00105" : "QT-2026-0105"
                  }
                  dateLabel="29 Nov 2026"
                  customerName="Haji Abdul Rehman Shaikh"
                  packageName="Umrah Platinum Package (15 Days)"
                  subtotal={240000}
                  totalBillAmount={230000}
                  packageSnapshot={SAMPLE_PACKAGE_SNAPSHOT}
                  includePackageAnnex={true}
                  siteSettings={siteSettings}
                  overrideConfig={config}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
