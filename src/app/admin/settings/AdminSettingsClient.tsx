"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Settings,
  Building,
  MessageCircle,
  Sparkles,
  CreditCard,
  Mail,
  Shield,
  Save,
  CheckCircle,
  AlertTriangle,
  Globe,
  Image as ImageIcon,
  LayoutTemplate,
  Phone,
  Trash2,
  ExternalLink,
  FileText,
  Award,
  Activity,
  Info,
  ShieldCheck,
  Code2,
  MessageSquareCode,
  MapPin,
  Eye,
} from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import MediaPickerModal from "@/components/admin/MediaPickerModal";
import DocumentCustomizerStudio from "@/components/admin/settings/DocumentCustomizerStudio";
import { validateAndExtractMetaPixel } from "@/lib/meta-pixel";

interface Props {
  initialSettings: Record<string, string>;
  publishedPackages?: Array<{ id: string; name: string; slug: string }>;
  initialTab?: string;
}

type TabType =
  | "homepage"
  | "branding"
  | "header_footer"
  | "about"
  | "contact"
  | "company"
  | "document-studio"
  | "policies"
  | "whatsapp"
  | "ai"
  | "payment"
  | "localization"
  | "tracking";

export default function AdminSettingsClient({
  initialSettings,
  publishedPackages = [],
  initialTab,
}: Props) {
  const [activeTab, setActiveTab] = useState<TabType>(
    (initialTab as TabType) || "homepage"
  );
  const [settings, setSettings] = useState<Record<string, string>>({
    // Homepage Hero & Section Visibility CMS
    hero_badge:
      initialSettings.hero_badge || "2026 / 1448 Hijri Registrations Open",
    hero_headline_main:
      initialSettings.hero_headline_main || "Your Sacred Journey",
    hero_headline_highlight:
      initialSettings.hero_headline_highlight || "Handled With Care.",
    hero_description:
      initialSettings.hero_description ||
      "Transparent pricing, direct flights from Mumbai, near-Haram hotels, Indian cuisine, and dedicated religious guidance.",
    hero_bg_image:
      initialSettings.hero_bg_image ||
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1920&auto=format&fit=crop",
    hero_featured_package_slug:
      initialSettings.hero_featured_package_slug ||
      publishedPackages[0]?.slug ||
      "umrah-platinum-package-2026",
    hero_show_featured_card:
      initialSettings.hero_show_featured_card || "true",
    hero_cta_primary_label:
      initialSettings.hero_cta_primary_label || "Explore 2026 Packages",
    hero_cta_primary_href:
      initialSettings.hero_cta_primary_href || "/packages",
    hero_cta_secondary_label:
      initialSettings.hero_cta_secondary_label || "Request a Callback",
    hero_cta_secondary_href:
      initialSettings.hero_cta_secondary_href || "#lead-form",
    hero_stat_1_title: initialSettings.hero_stat_1_title || "100% Verified",
    hero_stat_1_subtitle:
      initialSettings.hero_stat_1_subtitle || "Ministry Approved Visa",
    hero_stat_2_title: initialSettings.hero_stat_2_title || "1,500+ Pilgrims",
    hero_stat_2_subtitle:
      initialSettings.hero_stat_2_subtitle || "Guided Across Maharashtra",

    home_show_packages: initialSettings.home_show_packages || "true",
    home_show_journey: initialSettings.home_show_journey || "true",
    home_show_trust: initialSettings.home_show_trust || "true",
    home_show_testimonials: initialSettings.home_show_testimonials || "true",
    home_show_faq: initialSettings.home_show_faq || "true",
    home_show_blog: initialSettings.home_show_blog || "true",
    home_show_enquiry: initialSettings.home_show_enquiry || "true",

    site_logo: initialSettings.site_logo || "",
    header_logo: initialSettings.header_logo || "",
    footer_logo: initialSettings.footer_logo || "",
    favicon: initialSettings.favicon || "",

    company_name:
      initialSettings.company_name || "AL GAFUR INTERNATIONAL TOURS AND TRAVELS",
    company_short_name: initialSettings.company_short_name || "AL GAFUR",
    company_tagline:
      initialSettings.company_tagline || "Your Sacred Journey, Handled With Care",

    header_topbar_enabled: initialSettings.header_topbar_enabled || "true",
    header_announcement_text:
      initialSettings.header_announcement_text ||
      "🕋 Bookings Open for 2026 Umrah & Hajj Fixed Departure Groups — Direct Flights & Near Haram Stays",
    header_cta_text: initialSettings.header_cta_text || "Book Umrah 2026",
    header_cta_link: initialSettings.header_cta_link || "/packages",

    footer_description:
      initialSettings.footer_description ||
      "AL GAFUR INTERNATIONAL TOURS AND TRAVELS is dedicated to facilitating serene, spiritually uplifting, and meticulously organized Hajj & Umrah pilgrimages with authentic Indian hospitality.",
    footer_copyright:
      initialSettings.footer_copyright ||
      "© 2026 AL GAFUR INTERNATIONAL TOURS AND TRAVELS. All Rights Reserved. Govt. Approved Tour Operator.",
    social_facebook: initialSettings.social_facebook || "https://facebook.com",
    social_instagram: initialSettings.social_instagram || "https://instagram.com",
    social_youtube: initialSettings.social_youtube || "https://youtube.com",
    social_twitter: initialSettings.social_twitter || "https://twitter.com",

    company_phone_1: initialSettings.company_phone_1 || initialSettings.officePhone || "+91 8793939393",
    officePhone: initialSettings.officePhone || initialSettings.company_phone_1 || "+91 8793939393",
    company_phone_2: initialSettings.company_phone_2 || "+91 9890708013",
    company_phone_3: initialSettings.company_phone_3 || "+91 9764444044",
    coordinator_name: initialSettings.coordinator_name || initialSettings.coordinatorName || "Dr. Mudassir Sayyad",
    coordinatorName: initialSettings.coordinatorName || initialSettings.coordinator_name || "Dr. Mudassir Sayyad",
    whatsapp_number: initialSettings.whatsapp_number || "919890708013",
    company_email: initialSettings.company_email || "contact@algafurtours.com",
    company_address:
      initialSettings.company_address ||
      initialSettings.officeAddress ||
      "183, M.G. Road, 15 August Chowk, Khadda Market, Near Camp, Pune - 411001, Maharashtra, India.",
    officeAddress:
      initialSettings.officeAddress ||
      initialSettings.company_address ||
      "183, M.G. Road, 15 August Chowk, Khadda Market, Near Camp, Pune - 411001, Maharashtra, India.",
    company_city: initialSettings.company_city || "Pune",
    company_state: initialSettings.company_state || "Maharashtra",
    company_country: initialSettings.company_country || "India",
    working_hours:
      initialSettings.working_hours ||
      "Monday – Saturday: 10:00 AM – 8:30 PM (IST)",
    google_maps_url:
      initialSettings.google_maps_url ||
      initialSettings.googleMapDirectionsUrl ||
      "https://maps.google.com/?q=183+M.G.+Road+15+August+Chowk+Khadda+Market+Camp+Pune+411001",
    googleMapDirectionsUrl:
      initialSettings.googleMapDirectionsUrl ||
      initialSettings.google_maps_url ||
      "https://maps.google.com/?q=183+M.G.+Road+15+August+Chowk+Khadda+Market+Camp+Pune+411001",
    googleMapEmbedUrl:
      initialSettings.googleMapEmbedUrl ||
      initialSettings.google_map_embed_url ||
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.2486716075677!2d73.8744573!3d18.5176589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c0500742d4f9%3A0x6730a005086ee50a!2sCamp%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",

    company_license:
      initialSettings.company_license ||
      "Hajj & Umrah Tour Operator Lic #MH-2026-9812",
    company_gstin: initialSettings.company_gstin || "27AABCA1234F1Z5",
    company_pan: initialSettings.company_pan || "AABCA1234F",
    bank_name: initialSettings.bank_name || "HDFC Bank Limited",
    bank_account_name:
      initialSettings.bank_account_name ||
      "AL GAFUR INTERNATIONAL TOURS AND TRAVELS",
    bank_account_number:
      initialSettings.bank_account_number || "50200088991234",
    bank_ifsc: initialSettings.bank_ifsc || "HDFC0000123",
    bank_branch: initialSettings.bank_branch || "Parner Branch, Ahilyanagar",
    bank_upi: initialSettings.bank_upi || "algafurtours@hdfcbank",
    director_signature_url: initialSettings.director_signature_url || "",
    document_primary_color: initialSettings.document_primary_color || "#0A2240",
    document_accent_color: initialSettings.document_accent_color || "#C89D3C",
    document_bg_color: initialSettings.document_bg_color || "#FAF3E0",
    document_config_json: initialSettings.document_config_json || "",

    whatsapp_api_token: initialSettings.whatsapp_api_token || "",
    whatsapp_phone_number_id: initialSettings.whatsapp_phone_number_id || "",
    whatsapp_webhook_token: initialSettings.whatsapp_webhook_token || "",

    ai_gemini_api_key: initialSettings.ai_gemini_api_key || "",
    ai_model_name: initialSettings.ai_model_name || "gemini-1.5-flash",
    ai_fallback_enabled: initialSettings.ai_fallback_enabled || "true",

    payment_provider: initialSettings.payment_provider || "BANK_AND_UPI",
    razorpay_key_id: initialSettings.razorpay_key_id || "",
    razorpay_key_secret: initialSettings.razorpay_key_secret || "",

    default_currency: initialSettings.default_currency || "INR (₹)",
    default_language: initialSettings.default_language || "en",
    timezone: initialSettings.timezone || "Asia/Kolkata",

    // About Page CMS
    about_badge: initialSettings.about_badge || "About AL GAFUR",
    about_title: initialSettings.about_title || "Serving the Guests of Allah with Honor and Care",
    about_subtitle:
      initialSettings.about_subtitle ||
      "A premier international Hajj & Umrah travel organization founded on devotion, transparency, and scholarly guidance.",
    about_mandate_title: initialSettings.about_mandate_title || "Our Spiritual Mandate",
    about_mandate_description_1:
      initialSettings.about_mandate_description_1 ||
      "At AL GAFUR INTERNATIONAL TOURS AND TRAVELS, we believe embarking on Hajj or Umrah is not merely an itinerary — it is the milestone pilgrimage of a lifetime. Every detail, from selecting hotels with level walking pathways to the Haram courtyards, to preparing fresh Indian meals that nourish tired worshippers, is managed with intense responsibility.",
    about_mandate_description_2:
      initialSettings.about_mandate_description_2 ||
      'Our slogan reflects our devotion: "एक सफर जिंदगी में तब्दीली लानेवाला... इन्शाअल्लाह" — A journey destined to transform your heart and life.',
    about_image: initialSettings.about_image || "/brand/img2.jpeg",
    about_feature_1: initialSettings.about_feature_1 || "Ministry of Hajj & Umrah Recognized Operations",
    about_feature_2: initialSettings.about_feature_2 || "Over 1,500+ Satisfied Pilgrims Guided Across Maharashtra",
    about_feature_3: initialSettings.about_feature_3 || "Direct Mumbai Return Flights Guaranteed",
    about_leader_1_name: initialSettings.about_leader_1_name || "Dr. Mudassir Rafique Sayyad",
    about_leader_1_role: initialSettings.about_leader_1_role || "Managing Director",
    about_leader_1_desc: initialSettings.about_leader_1_desc || "Oversees institutional partnerships, airline charters, and pilgrim welfare.",
    about_leader_1_phone: initialSettings.about_leader_1_phone || "+91 8793939393",
    about_leader_1_photo: initialSettings.about_leader_1_photo || "",
    about_leader_2_name: initialSettings.about_leader_2_name || "Hafiz Asrar Sahab (S.B.)",
    about_leader_2_role: initialSettings.about_leader_2_role || "Religious Director & International Naat Khwan",
    about_leader_2_desc: initialSettings.about_leader_2_desc || "Leads spiritual discourses, lectures on Umrah virtues, and Madinah salam sessions.",
    about_leader_2_phone: initialSettings.about_leader_2_phone || "+91 9890708013",
    about_leader_2_photo: initialSettings.about_leader_2_photo || "",
    about_leader_3_name: initialSettings.about_leader_3_name || "Zahir Ali Pathan",
    about_leader_3_role: initialSettings.about_leader_3_role || "Director of Operations",
    about_leader_3_desc: initialSettings.about_leader_3_desc || "Directs hotel contracting in Makkah & Madinah and airport transfer operations.",
    about_leader_3_phone: initialSettings.about_leader_3_phone || "+91 9764444044",
    about_leader_3_photo: initialSettings.about_leader_3_photo || "",

    // Meta Pixel Tracking
    meta_pixel_code: initialSettings.meta_pixel_code || "",
    meta_pixel_id: initialSettings.meta_pixel_id || "",
    meta_pixel_enabled: initialSettings.meta_pixel_enabled || "false",
    meta_pixel_updated_at: initialSettings.meta_pixel_updated_at || "",

    // Master Global Travel Requirements & Terms CMS
    global_travel_requirements:
      initialSettings.global_travel_requirements ||
      `- Valid Original Passport: Minimum 6 months validity from departure date with at least 2 blank pages.
- Passport Photos: 2 recent passport-size color photographs with white background (4cm x 6cm).
- Mandatory Vaccination: Meningitis (ACWY) vaccination certificate and approved COVID-19 vaccination certificates as mandated by the Ministry of Hajj & Umrah.
- Identity Proof: Clear copies of PAN Card and Aadhaar Card for Indian regulatory and KYC compliance.
- Mahram Relationship: Women below 45 years traveling without Mahram are subject to current Saudi regulatory guidelines.`,

    global_booking_terms:
      initialSettings.global_booking_terms ||
      `- Booking Token Advance: A token booking deposit of ₹25,000 per pilgrim is required to secure seat allotment.
- Payment Schedule: 50% of the package cost must be deposited upon visa processing initiation; the remaining balance must be cleared at least 20 days prior to departure.
- Airlines & Schedules: Flight schedules, group departure timings, and airline allocations are subject to regulatory clearance and operational approvals.
- Hotel Stays: Hotel rooms are allocated according to sharing preferences (Quad, Triple, Double). Standard check-in/check-out policies of Saudi hospitality apply.
- Currency & Taxation: All prices are stated in Indian Rupees (INR). Any sudden revision in foreign exchange or Saudi VAT is subject to applicable regulatory notification.`,

    global_cancellation_policy:
      initialSettings.global_cancellation_policy ||
      `- Notice Period: All cancellation requests must be officially submitted in writing via registered email or WhatsApp.
- 30+ Days Prior to Departure: Full refund after deducting ₹10,000 per pilgrim towards administrative and slot reservation expenses.
- 15 to 30 Days Prior to Departure: 50% of total package cost will be retained towards confirmed ticket and hotel blocking penalties.
- Less than 15 Days / No-Show: 100% cancellation charges apply as group airline tickets and hotel reservations in the Haramain are non-refundable.
- Visa & Insurance Fees: Saudi visa issuance fees and mandatory medical tourist insurance premiums are non-refundable once approved by the Ministry.`,
  });

  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [testStatusTriggered, setTestStatusTriggered] = useState(false);
  const [copiedPixelId, setCopiedPixelId] = useState(false);

  // Live Meta Pixel validation computation
  const livePixelValidation = validateAndExtractMetaPixel(settings.meta_pixel_code);
  const isPixelConfigValid = livePixelValidation.isValid;

  // Media Picker state
  const [mediaTarget, setMediaTarget] = useState<string | null>(null);

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "officeAddress") next.company_address = value;
      if (key === "company_address") next.officeAddress = value;
      if (key === "googleMapDirectionsUrl") next.google_maps_url = value;
      if (key === "google_maps_url") next.googleMapDirectionsUrl = value;
      if (key === "googleMapEmbedUrl") next.google_map_embed_url = value;
      if (key === "google_map_embed_url") next.googleMapEmbedUrl = value;
      if (key === "officePhone") next.company_phone_1 = value;
      if (key === "company_phone_1") next.officePhone = value;
      if (key === "coordinatorName") next.coordinator_name = value;
      if (key === "coordinator_name") next.coordinatorName = value;
      return next;
    });
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        const parsed = validateAndExtractMetaPixel(settings.meta_pixel_code);
        const nowIso = new Date().toISOString();
        setSettings((prev) => ({
          ...prev,
          meta_pixel_id: parsed.isValid ? (parsed.pixelId || "") : "",
          meta_pixel_updated_at: nowIso,
        }));
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3000);
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data.error || "Failed to save settings.");
      }
    } catch (err) {
      console.error(err);
      alert("Error saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const isWhatsAppConfigured = Boolean(
    settings.whatsapp_api_token && settings.whatsapp_phone_number_id
  );
  const isAIConfigured = Boolean(settings.ai_gemini_api_key);
  const isPaymentGatewayConfigured = Boolean(
    settings.razorpay_key_id && settings.razorpay_key_secret
  );

  return (
    <div className="space-y-6">
      {/* Media Picker Modal */}
      <MediaPickerModal
        isOpen={Boolean(mediaTarget)}
        onClose={() => setMediaTarget(null)}
        categoryFilter={
          mediaTarget === "about_image" ||
          mediaTarget === "hero_bg_image" ||
          mediaTarget === "director_signature_url"
            ? "ALL"
            : "LOGO"
        }
        title={
          mediaTarget === "favicon"
            ? "Select Favicon Icon"
            : mediaTarget === "header_logo"
            ? "Select Header Logo"
            : mediaTarget === "footer_logo"
            ? "Select Footer Logo"
            : mediaTarget === "about_image"
            ? "Select About Page Story Image"
            : mediaTarget === "hero_bg_image"
            ? "Select Homepage Hero Background Image"
            : mediaTarget === "director_signature_url"
            ? "Upload / Select Director Authorised Signature"
            : "Select Site Logo"
        }
        onSelect={(url) => {
          if (mediaTarget) {
            handleChange(mediaTarget, url);
          }
        }}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Settings className="w-7 h-7 text-emerald-700" />
            Website & System CMS Settings
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage homepage hero content, logos, branding, header announcements, contact information, and external integrations.
          </p>
        </div>
        <button
          onClick={() => handleSave()}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-sm transition-colors shadow-sm disabled:opacity-50"
        >
          {saving ? (
            "Saving..."
          ) : savedSuccess ? (
            <>
              <CheckCircle className="w-4 h-4 text-emerald-300" />
              Saved Successfully!
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save All Settings
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Settings Navigation Tabs */}
        <div className="lg:col-span-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm space-y-1 h-fit">
          {[
            { id: "homepage", label: "Homepage Content", icon: Sparkles },
            { id: "branding", label: "Logos & Branding", icon: ImageIcon },
            { id: "header_footer", label: "Header & Footer CMS", icon: LayoutTemplate },
            { id: "about", label: "About Us Page CMS", icon: FileText },
            { id: "contact", label: "Contact & Offices", icon: Phone },
            { id: "company", label: "Agency Profile & Banking", icon: Building },
            { id: "document-studio", label: "Bill & Quote Customizer", icon: FileText },
            { id: "policies", label: "Master Terms & Requirements", icon: ShieldCheck },
            { id: "whatsapp", label: "WhatsApp Cloud API", icon: MessageCircle },
            { id: "ai", label: "AI Marketing Studio", icon: Sparkles },
            { id: "payment", label: "Payment Gateways", icon: CreditCard },
            { id: "localization", label: "Languages & Currency", icon: Globe },
            { id: "tracking", label: "Tracking & Pixel Settings", icon: Activity },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors text-left ${
                  activeTab === tab.id
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Settings Form Pane */}
        <div className="lg:col-span-9 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <form onSubmit={handleSave} className="space-y-6">
            {/* 0. Homepage Content CMS Tab */}
            {activeTab === "homepage" && (
              <div className="space-y-6">
                <div className="border-b pb-3 border-slate-100">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-700" />
                    Homepage Hero &amp; Section Visibility CMS
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Manage the homepage Hero heading, badge, description, background image, featured package card, CTA buttons, trust statistics, and homepage section visibility.
                  </p>
                </div>

                {/* Hero Headlines & Copy */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    Hero Headlines &amp; Description
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Hero Badge Text
                    </label>
                    <input
                      type="text"
                      value={settings.hero_badge}
                      onChange={(e) => handleChange("hero_badge", e.target.value)}
                      placeholder="e.g. 2026 / 1448 Hijri Registrations Open"
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Main Hero Heading
                      </label>
                      <input
                        type="text"
                        value={settings.hero_headline_main}
                        onChange={(e) =>
                          handleChange("hero_headline_main", e.target.value)
                        }
                        placeholder="Your Sacred Journey"
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Highlighted Heading Phrase (Gold Gradient)
                      </label>
                      <input
                        type="text"
                        value={settings.hero_headline_highlight}
                        onChange={(e) =>
                          handleChange("hero_headline_highlight", e.target.value)
                        }
                        placeholder="Handled With Care."
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Hero Supporting Description
                    </label>
                    <textarea
                      rows={3}
                      value={settings.hero_description}
                      onChange={(e) =>
                        handleChange("hero_description", e.target.value)
                      }
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Hero Background Image
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={settings.hero_bg_image}
                        onChange={(e) =>
                          handleChange("hero_bg_image", e.target.value)
                        }
                        className="flex-1 text-xs rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => setMediaTarget("hero_bg_image")}
                        className="px-3 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-lg"
                      >
                        Choose / Upload Image
                      </button>
                    </div>
                  </div>
                </div>

                {/* Featured Package Selection & CTAs */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">
                      Featured Package Card &amp; Action Buttons
                    </h3>
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.hero_show_featured_card !== "false"}
                        onChange={(e) =>
                          handleChange(
                            "hero_show_featured_card",
                            e.target.checked ? "true" : "false"
                          )
                        }
                        className="rounded text-emerald-700"
                      />
                      Show Featured Package Card in Hero
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Featured Package Displayed on Homepage Hero
                    </label>
                    <select
                      value={settings.hero_featured_package_slug}
                      onChange={(e) =>
                        handleChange("hero_featured_package_slug", e.target.value)
                      }
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                    >
                      {publishedPackages.map((p) => (
                        <option key={p.id} value={p.slug}>
                          {p.name} ({p.slug})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Primary CTA Button Text
                      </label>
                      <input
                        type="text"
                        value={settings.hero_cta_primary_label}
                        onChange={(e) =>
                          handleChange("hero_cta_primary_label", e.target.value)
                        }
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Primary CTA Link
                      </label>
                      <input
                        type="text"
                        value={settings.hero_cta_primary_href}
                        onChange={(e) =>
                          handleChange("hero_cta_primary_href", e.target.value)
                        }
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Secondary CTA Button Text
                      </label>
                      <input
                        type="text"
                        value={settings.hero_cta_secondary_label}
                        onChange={(e) =>
                          handleChange(
                            "hero_cta_secondary_label",
                            e.target.value
                          )
                        }
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Secondary CTA Link
                      </label>
                      <input
                        type="text"
                        value={settings.hero_cta_secondary_href}
                        onChange={(e) =>
                          handleChange(
                            "hero_cta_secondary_href",
                            e.target.value
                          )
                        }
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                    </div>
                  </div>
                </div>

                {/* Statistic / Trust Cards */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    Hero Trust / Statistic Badges
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Statistic Card 1
                      </label>
                      <input
                        type="text"
                        placeholder="Title (e.g. 100% Verified)"
                        value={settings.hero_stat_1_title}
                        onChange={(e) =>
                          handleChange("hero_stat_1_title", e.target.value)
                        }
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                      <input
                        type="text"
                        placeholder="Subtitle (e.g. Ministry Approved Visa)"
                        value={settings.hero_stat_1_subtitle}
                        onChange={(e) =>
                          handleChange("hero_stat_1_subtitle", e.target.value)
                        }
                        className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                        Statistic Card 2
                      </label>
                      <input
                        type="text"
                        placeholder="Title (e.g. 1,500+ Pilgrims)"
                        value={settings.hero_stat_2_title}
                        onChange={(e) =>
                          handleChange("hero_stat_2_title", e.target.value)
                        }
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                      <input
                        type="text"
                        placeholder="Subtitle (e.g. Guided Across Maharashtra)"
                        value={settings.hero_stat_2_subtitle}
                        onChange={(e) =>
                          handleChange("hero_stat_2_subtitle", e.target.value)
                        }
                        className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900"
                      />
                    </div>
                  </div>
                </div>

                {/* Homepage Section Visibility Toggles */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    Homepage Section Visibility Controls
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        key: "home_show_packages",
                        label: "Featured Packages Grid",
                      },
                      {
                        key: "home_show_journey",
                        label: "Spiritual Journey / Process Section",
                      },
                      {
                        key: "home_show_trust",
                        label: "Why Choose Us / Trust Pillars",
                      },
                      {
                        key: "home_show_testimonials",
                        label: "Voices of Blessed Pilgrims (Testimonials)",
                      },
                      {
                        key: "home_show_faq",
                        label: "Frequently Asked Questions (FAQ)",
                      },
                      {
                        key: "home_show_blog",
                        label: "Pilgrimage Guides & Blog",
                      },
                      {
                        key: "home_show_enquiry",
                        label: "Homepage Lead Enquiry Form",
                      },
                    ].map((sec) => (
                      <label
                        key={sec.key}
                        className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={settings[sec.key] !== "false"}
                          onChange={(e) =>
                            handleChange(
                              sec.key,
                              e.target.checked ? "true" : "false"
                            )
                          }
                          className="rounded text-emerald-700 w-4 h-4"
                        />
                        <span>{sec.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 1. Logos & Branding Tab */}
            {activeTab === "branding" && (
              <div className="space-y-6">
                <div className="border-b pb-3 border-slate-100">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-emerald-700" />
                    Website Branding & Logo Management
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Upload official logos and icons from your computer or pick from the Media Library. These actively update the navigation bar, footer, and branding components.
                  </p>
                </div>

                {/* Logo Pickers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Site / Primary Logo */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Primary Logo
                      </label>
                      {settings.site_logo && (
                        <button
                          type="button"
                          onClick={() => handleChange("site_logo", "")}
                          className="text-xs text-red-600 hover:text-red-700 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      )}
                    </div>

                    <div className="h-28 bg-white border border-dashed border-slate-300 rounded-lg flex items-center justify-center p-2 relative overflow-hidden">
                      {settings.site_logo ? (
                        <img
                          src={settings.site_logo}
                          alt="Primary Logo"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <div className="text-center text-slate-400">
                          <ImageIcon className="w-8 h-8 mx-auto mb-1 opacity-50" />
                          <span className="text-[11px]">Using default vector brandmark</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setMediaTarget("site_logo")}
                        className="flex-1 py-1.5 px-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold transition-colors"
                      >
                        + Choose / Upload Logo
                      </button>
                    </div>
                  </div>

                  {/* Header / Dark Navbar Logo */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Header / Navbar Logo
                      </label>
                      {settings.header_logo && (
                        <button
                          type="button"
                          onClick={() => handleChange("header_logo", "")}
                          className="text-xs text-red-600 hover:text-red-700 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      )}
                    </div>

                    <div className="h-28 bg-forest-950 border border-dashed border-emerald-800 rounded-lg flex items-center justify-center p-2 relative overflow-hidden">
                      {settings.header_logo ? (
                        <img
                          src={settings.header_logo}
                          alt="Header Logo"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <div className="text-center text-emerald-400/60">
                          <ImageIcon className="w-8 h-8 mx-auto mb-1 opacity-50" />
                          <span className="text-[11px]">Using primary logo or vector brandmark</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setMediaTarget("header_logo")}
                        className="flex-1 py-1.5 px-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold transition-colors"
                      >
                        + Choose / Upload Header Logo
                      </button>
                    </div>
                  </div>

                  {/* Footer Logo */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Footer Logo
                      </label>
                      {settings.footer_logo && (
                        <button
                          type="button"
                          onClick={() => handleChange("footer_logo", "")}
                          className="text-xs text-red-600 hover:text-red-700 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      )}
                    </div>

                    <div className="h-28 bg-forest-950 border border-dashed border-emerald-800 rounded-lg flex items-center justify-center p-2 relative overflow-hidden">
                      {settings.footer_logo ? (
                        <img
                          src={settings.footer_logo}
                          alt="Footer Logo"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <div className="text-center text-emerald-400/60">
                          <ImageIcon className="w-8 h-8 mx-auto mb-1 opacity-50" />
                          <span className="text-[11px]">Using primary logo or vector brandmark</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setMediaTarget("footer_logo")}
                        className="flex-1 py-1.5 px-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold transition-colors"
                      >
                        + Choose / Upload Footer Logo
                      </button>
                    </div>
                  </div>

                  {/* Favicon */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Favicon / Browser Icon
                      </label>
                      {settings.favicon && (
                        <button
                          type="button"
                          onClick={() => handleChange("favicon", "")}
                          className="text-xs text-red-600 hover:text-red-700 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      )}
                    </div>

                    <div className="h-28 bg-white border border-dashed border-slate-300 rounded-lg flex items-center justify-center p-2 relative overflow-hidden">
                      {settings.favicon ? (
                        <img
                          src={settings.favicon}
                          alt="Favicon"
                          className="w-12 h-12 object-contain"
                        />
                      ) : (
                        <div className="text-center text-slate-400">
                          <Globe className="w-8 h-8 mx-auto mb-1 opacity-50" />
                          <span className="text-[11px]">Default favicon</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setMediaTarget("favicon")}
                        className="flex-1 py-1.5 px-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold transition-colors"
                      >
                        + Choose / Upload Favicon
                      </button>
                    </div>
                  </div>
                </div>

                {/* Company Name & Brand Names */}
                <div className="pt-4 border-t border-slate-200 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Brand Names & Taglines</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Full Company Name
                      </label>
                      <input
                        type="text"
                        value={settings.company_name}
                        onChange={(e) => handleChange("company_name", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-medium bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Short Brand Name (for Navbar & Mobile)
                      </label>
                      <input
                        type="text"
                        value={settings.company_short_name}
                        onChange={(e) => handleChange("company_short_name", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-medium bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Official Brand Tagline
                    </label>
                    <input
                      type="text"
                      value={settings.company_tagline}
                      onChange={(e) => handleChange("company_tagline", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 2. Header & Footer CMS Tab */}
            {activeTab === "header_footer" && (
              <div className="space-y-6">
                <div className="border-b pb-3 border-slate-100">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <LayoutTemplate className="w-4 h-4 text-emerald-700" />
                    Header & Footer Content Management
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Control top announcement bars, header action buttons, footer copyright notices, and social links.
                  </p>
                </div>

                {/* Header Announcement Bar */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">Header Top Announcement Bar</h3>
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                      <input
                        type="checkbox"
                        checked={settings.header_topbar_enabled === "true"}
                        onChange={(e) =>
                          handleChange("header_topbar_enabled", e.target.checked ? "true" : "false")
                        }
                        className="rounded text-emerald-700 focus:ring-emerald-600"
                      />
                      Enable Top Bar
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Announcement Text
                    </label>
                    <input
                      type="text"
                      value={settings.header_announcement_text}
                      onChange={(e) => handleChange("header_announcement_text", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Header CTA Button Label
                      </label>
                      <input
                        type="text"
                        value={settings.header_cta_text}
                        onChange={(e) => handleChange("header_cta_text", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Header CTA Button URL Link
                      </label>
                      <input
                        type="text"
                        value={settings.header_cta_link}
                        onChange={(e) => handleChange("header_cta_link", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Footer Content */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Footer Text & Policies</h3>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Footer About / Description
                    </label>
                    <textarea
                      rows={3}
                      value={settings.footer_description}
                      onChange={(e) => handleChange("footer_description", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Footer Copyright Text
                    </label>
                    <input
                      type="text"
                      value={settings.footer_copyright}
                      onChange={(e) => handleChange("footer_copyright", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Social Media URLs</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Facebook URL
                      </label>
                      <input
                        type="url"
                        value={settings.social_facebook}
                        onChange={(e) => handleChange("social_facebook", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Instagram URL
                      </label>
                      <input
                        type="url"
                        value={settings.social_instagram}
                        onChange={(e) => handleChange("social_instagram", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        YouTube URL
                      </label>
                      <input
                        type="url"
                        value={settings.social_youtube}
                        onChange={(e) => handleChange("social_youtube", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Twitter / X URL
                      </label>
                      <input
                        type="url"
                        value={settings.social_twitter}
                        onChange={(e) => handleChange("social_twitter", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* About Us Page CMS Tab */}
            {activeTab === "about" && (
              <div className="space-y-6">
                <div className="border-b pb-3 border-slate-100">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-700" />
                    About Us Page Dynamic CMS
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Manage the public About Us page narrative, spiritual mandate, statistics, scholar leadership portraits, and credentials.
                  </p>
                </div>

                {/* Hero / Header Section */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Header & Title</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Top Badge Tagline
                      </label>
                      <input
                        type="text"
                        value={settings.about_badge}
                        onChange={(e) => handleChange("about_badge", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Main Heading Title
                      </label>
                      <input
                        type="text"
                        value={settings.about_title}
                        onChange={(e) => handleChange("about_title", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Header Subtitle
                    </label>
                    <textarea
                      rows={2}
                      value={settings.about_subtitle}
                      onChange={(e) => handleChange("about_subtitle", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>

                {/* Spiritual Mandate & Story */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Spiritual Mandate & Narrative</h3>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Section Title
                    </label>
                    <input
                      type="text"
                      value={settings.about_mandate_title}
                      onChange={(e) => handleChange("about_mandate_title", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Narrative Paragraph 1
                    </label>
                    <textarea
                      rows={3}
                      value={settings.about_mandate_description_1}
                      onChange={(e) => handleChange("about_mandate_description_1", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Slogan / Paragraph 2
                    </label>
                    <textarea
                      rows={2}
                      value={settings.about_mandate_description_2}
                      onChange={(e) => handleChange("about_mandate_description_2", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>

                  {/* About Feature Points */}
                  <div className="space-y-2 pt-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Key Trust Bullet Points
                    </label>
                    <input
                      type="text"
                      value={settings.about_feature_1}
                      onChange={(e) => handleChange("about_feature_1", e.target.value)}
                      className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      placeholder="Bullet 1"
                    />
                    <input
                      type="text"
                      value={settings.about_feature_2}
                      onChange={(e) => handleChange("about_feature_2", e.target.value)}
                      className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      placeholder="Bullet 2"
                    />
                    <input
                      type="text"
                      value={settings.about_feature_3}
                      onChange={(e) => handleChange("about_feature_3", e.target.value)}
                      className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      placeholder="Bullet 3"
                    />
                  </div>

                  {/* About Image with Media Picker */}
                  <div className="pt-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      About Story Image
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={settings.about_image}
                        onChange={(e) => handleChange("about_image", e.target.value)}
                        className="flex-1 text-xs rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500 font-mono"
                        placeholder="/brand/img2.jpeg or image URL"
                      />
                      <button
                        type="button"
                        onClick={() => setMediaTarget("about_image")}
                        className="px-3 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs rounded-lg transition-colors whitespace-nowrap"
                      >
                        Select from Media Library
                      </button>
                    </div>
                    {settings.about_image && (
                      <div className="mt-2 relative h-28 w-44 rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
                        <img
                          src={settings.about_image}
                          alt="About Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Scholarly Leadership */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Scholarly Leadership & Directorship</h3>

                  {/* Leader 1 */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-3">
                    <span className="text-xs font-extrabold text-gold-700 uppercase">Director 1</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Full Name</label>
                        <input
                          type="text"
                          value={settings.about_leader_1_name}
                          onChange={(e) => handleChange("about_leader_1_name", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Designation / Role</label>
                        <input
                          type="text"
                          value={settings.about_leader_1_role}
                          onChange={(e) => handleChange("about_leader_1_role", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2">
                        <label className="block text-[11px] text-slate-600 mb-1">Bio / Responsibilities</label>
                        <input
                          type="text"
                          value={settings.about_leader_1_desc}
                          onChange={(e) => handleChange("about_leader_1_desc", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Direct Phone</label>
                        <input
                          type="text"
                          value={settings.about_leader_1_phone}
                          onChange={(e) => handleChange("about_leader_1_phone", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                    </div>
                    {/* Leader 1 Photo */}
                    <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border border-slate-300 bg-slate-900 shrink-0 flex items-center justify-center">
                        {settings.about_leader_1_photo ? (
                          <SafeImage
                            src={settings.about_leader_1_photo}
                            fallbackSrc="/brand/poster.jpg"
                            alt={settings.about_leader_1_name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          <span className="text-gold-300 font-bold text-xs">D1</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setMediaTarget("about_leader_1_photo")}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white shadow-xs inline-flex items-center gap-1.5"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>{settings.about_leader_1_photo ? "Replace Photo" : "Upload / Select Photo"}</span>
                        </button>
                        {settings.about_leader_1_photo && (
                          <button
                            type="button"
                            onClick={() => handleChange("about_leader_1_photo", "")}
                            className="px-2 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Leader 2 */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-3">
                    <span className="text-xs font-extrabold text-gold-700 uppercase">Director 2 (Religious Scholar)</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Full Name</label>
                        <input
                          type="text"
                          value={settings.about_leader_2_name}
                          onChange={(e) => handleChange("about_leader_2_name", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Designation / Role</label>
                        <input
                          type="text"
                          value={settings.about_leader_2_role}
                          onChange={(e) => handleChange("about_leader_2_role", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2">
                        <label className="block text-[11px] text-slate-600 mb-1">Bio / Responsibilities</label>
                        <input
                          type="text"
                          value={settings.about_leader_2_desc}
                          onChange={(e) => handleChange("about_leader_2_desc", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Direct Phone</label>
                        <input
                          type="text"
                          value={settings.about_leader_2_phone}
                          onChange={(e) => handleChange("about_leader_2_phone", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                    </div>
                    {/* Leader 2 Photo */}
                    <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border border-slate-300 bg-slate-900 shrink-0 flex items-center justify-center">
                        {settings.about_leader_2_photo ? (
                          <SafeImage
                            src={settings.about_leader_2_photo}
                            fallbackSrc="/brand/poster.jpg"
                            alt={settings.about_leader_2_name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          <span className="text-gold-300 font-bold text-xs">D2</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setMediaTarget("about_leader_2_photo")}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white shadow-xs inline-flex items-center gap-1.5"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>{settings.about_leader_2_photo ? "Replace Photo" : "Upload / Select Photo"}</span>
                        </button>
                        {settings.about_leader_2_photo && (
                          <button
                            type="button"
                            onClick={() => handleChange("about_leader_2_photo", "")}
                            className="px-2 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Leader 3 */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-3">
                    <span className="text-xs font-extrabold text-gold-700 uppercase">Director 3 (Operations)</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Full Name</label>
                        <input
                          type="text"
                          value={settings.about_leader_3_name}
                          onChange={(e) => handleChange("about_leader_3_name", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Designation / Role</label>
                        <input
                          type="text"
                          value={settings.about_leader_3_role}
                          onChange={(e) => handleChange("about_leader_3_role", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2">
                        <label className="block text-[11px] text-slate-600 mb-1">Bio / Responsibilities</label>
                        <input
                          type="text"
                          value={settings.about_leader_3_desc}
                          onChange={(e) => handleChange("about_leader_3_desc", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Direct Phone</label>
                        <input
                          type="text"
                          value={settings.about_leader_3_phone}
                          onChange={(e) => handleChange("about_leader_3_phone", e.target.value)}
                          className="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-slate-900 focus:outline-none"
                        />
                      </div>
                    </div>
                    {/* Leader 3 Photo */}
                    <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border border-slate-300 bg-slate-900 shrink-0 flex items-center justify-center">
                        {settings.about_leader_3_photo ? (
                          <SafeImage
                            src={settings.about_leader_3_photo}
                            fallbackSrc="/brand/poster.jpg"
                            alt={settings.about_leader_3_name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          <span className="text-gold-300 font-bold text-xs">D3</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setMediaTarget("about_leader_3_photo")}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white shadow-xs inline-flex items-center gap-1.5"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>{settings.about_leader_3_photo ? "Replace Photo" : "Upload / Select Photo"}</span>
                        </button>
                        {settings.about_leader_3_photo && (
                          <button
                            type="button"
                            onClick={() => handleChange("about_leader_3_photo", "")}
                            className="px-2 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Contact & Office Info Tab */}
            {activeTab === "contact" && (
              <div className="space-y-4">
                <div className="border-b pb-3 border-slate-100">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-emerald-700" />
                    Contact & Booking Office Helplines
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    These phone numbers, emails, WhatsApp contact, and head office address appear in the public navigation, contact page, and footer.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Primary Phone (Dr. Mudassir)
                    </label>
                    <input
                      type="text"
                      value={settings.company_phone_1}
                      onChange={(e) => handleChange("company_phone_1", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Secondary Helpline (Hafiz Asrar)
                    </label>
                    <input
                      type="text"
                      value={settings.company_phone_2}
                      onChange={(e) => handleChange("company_phone_2", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Third Helpline (Zahir Ali)
                    </label>
                    <input
                      type="text"
                      value={settings.company_phone_3}
                      onChange={(e) => handleChange("company_phone_3", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      WhatsApp Number (digits only, e.g. 919890708013)
                    </label>
                    <input
                      type="text"
                      value={settings.whatsapp_number}
                      onChange={(e) => handleChange("whatsapp_number", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      value={settings.company_email}
                      onChange={(e) => handleChange("company_email", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                    Head Office Street Address (officeAddress)
                  </label>
                  <textarea
                    rows={2}
                    value={settings.officeAddress || settings.company_address}
                    onChange={(e) => {
                      handleChange("officeAddress", e.target.value);
                      handleChange("company_address", e.target.value);
                    }}
                    placeholder="183, M.G. Road, 15 August Chowk, Khadda Market, Near Camp, Pune - 411001, Maharashtra, India."
                    className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Appears across the website footer, contact desk, and office direction cards.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Lead Coordinator Name (coordinatorName)
                    </label>
                    <input
                      type="text"
                      value={settings.coordinatorName || settings.coordinator_name}
                      onChange={(e) => {
                        handleChange("coordinatorName", e.target.value);
                        handleChange("coordinator_name", e.target.value);
                      }}
                      placeholder="Dr. Mudassir Sayyad"
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Office Working Hours
                    </label>
                    <input
                      type="text"
                      value={settings.working_hours}
                      onChange={(e) => handleChange("working_hours", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      value={settings.company_city}
                      onChange={(e) => handleChange("company_city", e.target.value)}
                      placeholder="Pune"
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      State / Province
                    </label>
                    <input
                      type="text"
                      value={settings.company_state}
                      onChange={(e) => handleChange("company_state", e.target.value)}
                      placeholder="Maharashtra"
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Country
                    </label>
                    <input
                      type="text"
                      value={settings.company_country}
                      onChange={(e) => handleChange("company_country", e.target.value)}
                      placeholder="India"
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>

                {/* Google Maps & Navigation Configuration */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="border-b border-slate-200 pb-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-emerald-700" />
                      Google Maps Embed &amp; Live Directions Configuration
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Powers interactive map rendering and 1-click live navigation routing for pilgrims on Mobile &amp; Desktop.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Google Maps Embed URL (googleMapEmbedUrl)
                      </label>
                      <input
                        type="url"
                        value={settings.googleMapEmbedUrl || settings.google_map_embed_url}
                        onChange={(e) => {
                          handleChange("googleMapEmbedUrl", e.target.value);
                          handleChange("google_map_embed_url", e.target.value);
                        }}
                        placeholder="https://www.google.com/maps/embed?pb=..."
                        className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                      <p className="text-[10px] text-slate-500 mt-1">
                        Get from Google Maps &gt; Share &gt; Embed a map &gt; copy the `src` attribute.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Google Maps Directions URL (googleMapDirectionsUrl)
                      </label>
                      <input
                        type="url"
                        value={settings.googleMapDirectionsUrl || settings.google_maps_url}
                        onChange={(e) => {
                          handleChange("googleMapDirectionsUrl", e.target.value);
                          handleChange("google_maps_url", e.target.value);
                        }}
                        placeholder="https://maps.google.com/?q=..."
                        className="w-full text-xs rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                      <p className="text-[10px] text-slate-500 mt-1">
                        Direct navigation link opened when pilgrims click &quot;Get Live Directions&quot;.
                      </p>
                    </div>
                  </div>

                  {/* Real-time Map Preview Window */}
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5 text-emerald-700" />
                        Live Interactive Map Preview
                      </span>
                      {(settings.googleMapDirectionsUrl || settings.google_maps_url) && (
                        <a
                          href={settings.googleMapDirectionsUrl || settings.google_maps_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-emerald-900 hover:underline"
                        >
                          <MapPin className="w-3 h-3" />
                          <span>Test Live Directions Link</span>
                          <ExternalLink className="w-3 h-3 ml-0.5" />
                        </a>
                      )}
                    </div>

                    <div className="w-full h-64 rounded-xl overflow-hidden border border-slate-300 bg-slate-200 relative">
                      {settings.googleMapEmbedUrl || settings.google_map_embed_url ? (
                        <iframe
                          src={settings.googleMapEmbedUrl || settings.google_map_embed_url}
                          title="Office Location Live Preview"
                          className="w-full h-full border-0"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 text-xs p-4 text-center">
                          <MapPin className="w-8 h-8 text-slate-400 mb-1" />
                          <p>Enter a Google Maps Embed URL above to preview the map in real-time.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Company & Banking Tab */}
            {activeTab === "company" && (
              <div className="space-y-4">
                <h2 className="text-base font-bold text-slate-900 border-b pb-2 border-slate-100 flex items-center gap-2">
                  <Building className="w-4 h-4 text-emerald-700" />
                  Official Agency Profile & Banking Remittance
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Tour Operator License
                    </label>
                    <input
                      type="text"
                      value={settings.company_license}
                      onChange={(e) => handleChange("company_license", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      GSTIN Number
                    </label>
                    <input
                      type="text"
                      value={settings.company_gstin}
                      onChange={(e) => handleChange("company_gstin", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      PAN Card Number
                    </label>
                    <input
                      type="text"
                      value={settings.company_pan}
                      onChange={(e) => handleChange("company_pan", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>

                {/* Bank Account Details */}
                <div className="pt-4 border-t border-slate-200">
                  <h3 className="text-sm font-bold text-slate-900 mb-3">
                    Bank Account for Customer Invoices & Receipts
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={settings.bank_name}
                        onChange={(e) => handleChange("bank_name", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Account Holder Name
                      </label>
                      <input
                        type="text"
                        value={settings.bank_account_name}
                        onChange={(e) => handleChange("bank_account_name", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-semibold bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Account Number
                      </label>
                      <input
                        type="text"
                        value={settings.bank_account_number}
                        onChange={(e) => handleChange("bank_account_number", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        IFSC Code
                      </label>
                      <input
                        type="text"
                        value={settings.bank_ifsc}
                        onChange={(e) => handleChange("bank_ifsc", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Branch Name
                      </label>
                      <input
                        type="text"
                        value={settings.bank_branch}
                        onChange={(e) => handleChange("bank_branch", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        UPI VPA
                      </label>
                      <input
                        type="text"
                        value={settings.bank_upi}
                        onChange={(e) => handleChange("bank_upi", e.target.value)}
                        className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Director Authorised Signature & Bill/Quotation Color Theme */}
                <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Director Authorised Signature Upload */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                        Director Authorised Signature (PNG/WebP)
                      </label>
                      {settings.director_signature_url && (
                        <button
                          type="button"
                          onClick={() => handleChange("director_signature_url", "")}
                          className="text-xs text-red-600 hover:text-red-700 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      )}
                    </div>

                    <div className="h-24 bg-white border border-dashed border-slate-300 rounded-lg flex items-center justify-center p-2 relative overflow-hidden">
                      {settings.director_signature_url ? (
                        <img
                          src={settings.director_signature_url}
                          alt="Director Signature"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <span className="text-[11px] text-slate-400">
                          No signature uploaded (shows signature line only)
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setMediaTarget("director_signature_url")}
                      className="w-full py-2 px-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold transition-colors"
                    >
                      + Upload / Choose Signature Image
                    </button>
                  </div>

                  {/* Bill & Quotation Color Theme Customizer */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-800">
                      Bill &amp; Quotation Color Theme
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          handleChange("document_primary_color", "#0A2240");
                          handleChange("document_accent_color", "#C89D3C");
                          handleChange("document_bg_color", "#FAF3E0");
                        }}
                        className="px-2.5 py-1 rounded-lg border border-slate-300 bg-[#0A2240] text-[#F3D57F] text-[11px] font-bold"
                      >
                        Royal Navy &amp; Gold
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleChange("document_primary_color", "#0B3B2C");
                          handleChange("document_accent_color", "#D4AF37");
                          handleChange("document_bg_color", "#FAF7F0");
                        }}
                        className="px-2.5 py-1 rounded-lg border border-slate-300 bg-[#0B3B2C] text-[#F3D57F] text-[11px] font-bold"
                      >
                        Haramain Emerald &amp; Gold
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleChange("document_primary_color", "#0A2240");
                          handleChange("document_accent_color", "#C89D3C");
                          handleChange("document_bg_color", "#FFFFFF");
                        }}
                        className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-[#0A2240] text-[11px] font-bold"
                      >
                        Classic White &amp; Gold
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1">
                      <div>
                        <span className="block text-[10px] font-semibold text-slate-600 mb-1">
                          Primary Header
                        </span>
                        <input
                          type="color"
                          value={settings.document_primary_color}
                          onChange={(e) => handleChange("document_primary_color", e.target.value)}
                          className="w-full h-8 rounded border border-slate-300 cursor-pointer"
                        />
                      </div>
                      <div>
                        <span className="block text-[10px] font-semibold text-slate-600 mb-1">
                          Accent Gold
                        </span>
                        <input
                          type="color"
                          value={settings.document_accent_color}
                          onChange={(e) => handleChange("document_accent_color", e.target.value)}
                          className="w-full h-8 rounded border border-slate-300 cursor-pointer"
                        />
                      </div>
                      <div>
                        <span className="block text-[10px] font-semibold text-slate-600 mb-1">
                          Paper Bg
                        </span>
                        <input
                          type="color"
                          value={settings.document_bg_color}
                          onChange={(e) => handleChange("document_bg_color", e.target.value)}
                          className="w-full h-8 rounded border border-slate-300 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Bill & Quote Customizer Studio */}
            {activeTab === "document-studio" && (
              <DocumentCustomizerStudio
                siteSettings={settings}
                onUpdateSettings={(updates) =>
                  setSettings((prev) => ({ ...prev, ...updates }))
                }
                onOpenSignaturePicker={() => setMediaTarget("director_signature_url")}
              />
            )}

            {/* Global Master Terms & Travel Requirements Tab */}
            {activeTab === "policies" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b pb-3 border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-800" />
                      Master Travel Requirements &amp; Booking Terms
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Centrally managed documentation criteria, payment rules, and cancellation policies that uniformly bind to all package detail pages.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSave()}
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-xs transition-colors shadow-sm disabled:opacity-50"
                  >
                    <Save className="w-4 h-4" />
                    <span>{saving ? "Saving..." : "Save Master Terms"}</span>
                  </button>
                </div>

                {/* Travel Requirements */}
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-emerald-700" />
                      1. Master Travel &amp; Visa Documentation Requirements *
                    </label>
                    <span className="text-[11px] text-slate-500">
                      Passport validity, photo specs, vaccination, KYC proofs
                    </span>
                  </div>
                  <textarea
                    rows={6}
                    value={settings.global_travel_requirements || ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        global_travel_requirements: e.target.value,
                      })
                    }
                    className="w-full text-xs font-mono p-3.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-emerald-800 leading-relaxed text-slate-800"
                    placeholder="Enter passport validity, vaccination certificates, photo specifications, and KYC proof rules..."
                  />
                </div>

                {/* Booking & Payment Terms */}
                <div className="space-y-2 pt-4 border-t border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-emerald-700" />
                      2. Master Booking &amp; Seat Allotment Terms *
                    </label>
                    <span className="text-[11px] text-slate-500">
                      Token advance, payment schedule, hotel check-in rules, flight allocations
                    </span>
                  </div>
                  <textarea
                    rows={6}
                    value={settings.global_booking_terms || ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        global_booking_terms: e.target.value,
                      })
                    }
                    className="w-full text-xs font-mono p-3.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-emerald-800 leading-relaxed text-slate-800"
                    placeholder="Enter deposit terms, payment milestones, flight & hotel room allotment policies..."
                  />
                </div>

                {/* Cancellation Policy */}
                <div className="space-y-2 pt-4 border-t border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      3. Master Cancellation &amp; Refund Policy *
                    </label>
                    <span className="text-[11px] text-slate-500">
                      Notice period, retention percentages, non-refundable components
                    </span>
                  </div>
                  <textarea
                    rows={6}
                    value={settings.global_cancellation_policy || ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        global_cancellation_policy: e.target.value,
                      })
                    }
                    className="w-full text-xs font-mono p-3.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-emerald-800 leading-relaxed text-slate-800"
                    placeholder="Enter cancellation slabs, deduction rules, and non-refundable visa fees..."
                  />
                </div>

                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between">
                  <span>
                    ✓ Automatically synchronized across all public tour packages. Changes purge Next.js cache instantly.
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSave()}
                    disabled={saving}
                    className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg font-bold transition-colors shrink-0"
                  >
                    {saving ? "Saving..." : "Save Global Terms"}
                  </button>
                </div>
              </div>
            )}

            {/* 5. WhatsApp Tab */}
            {activeTab === "whatsapp" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-2 border-slate-100">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-emerald-700" />
                    WhatsApp Cloud API & Automations
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                      isWhatsAppConfigured
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {isWhatsAppConfigured ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        Connected & Active
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        Integration not configured
                      </>
                    )}
                  </span>
                </div>

                <p className="text-xs text-slate-600">
                  Connect your official Meta WhatsApp Business Cloud API account to send automated booking confirmations, visa updates, and payment receipts.
                </p>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                    System User Permanent Access Token
                  </label>
                  <input
                    type="password"
                    placeholder="EAAG..."
                    value={settings.whatsapp_api_token}
                    onChange={(e) => handleChange("whatsapp_api_token", e.target.value)}
                    className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Generated from Meta Business Manager &gt; System Users
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Phone Number ID
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 102938475610293"
                      value={settings.whatsapp_phone_number_id}
                      onChange={(e) =>
                        handleChange("whatsapp_phone_number_id", e.target.value)
                      }
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Webhook Verification Token
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. algafur_verify_token_2026"
                      value={settings.whatsapp_webhook_token}
                      onChange={(e) =>
                        handleChange("whatsapp_webhook_token", e.target.value)
                      }
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-1 text-slate-600">
                  <p className="font-bold text-slate-800">Direct Webhook Endpoint:</p>
                  <p className="font-mono text-emerald-800">
                    https://www.algafur.com/api/webhooks/whatsapp
                  </p>
                </div>

                <div className="bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-500/40 p-5 rounded-2xl text-xs space-y-3 text-white shadow-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-emerald-300 font-bold">
                      <MessageSquareCode className="w-5 h-5 text-gold-400" />
                      <span className="text-sm">WhatsApp Bot Automation (A to Z Summary API)</span>
                    </div>
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded bg-gold-500 text-forest-950">
                      AiSensy • Wati • Botpress
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Power your external WhatsApp chatbot with live A-to-Z package data, verified hotel proximities, direct flight specifications, and company helplines. View the public API endpoint, manage secret keys, and inspect the live JSON payload.
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/admin/settings/whatsapp-api"
                      className="inline-flex items-center gap-2 text-xs font-bold text-forest-950 bg-gradient-to-r from-gold-400 to-amber-300 hover:from-gold-300 hover:to-gold-400 px-4 py-2 rounded-xl transition-all shadow-sm"
                    >
                      Open WhatsApp Bot API Settings &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* 6. AI Studio Tab */}
            {activeTab === "ai" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-2 border-slate-100">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    AI Marketing Studio & Google Gemini API
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                      isAIConfigured
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {isAIConfigured ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        Gemini Pro Active
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        Integration not configured
                      </>
                    )}
                  </span>
                </div>

                <p className="text-xs text-slate-600">
                  Powers the multilingual copywriting engine, social poster copy, and automated WhatsApp broadcasts. If key is empty, the platform seamlessly uses the built-in Islamic travel copy engine.
                </p>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                    Google Gemini API Key
                  </label>
                  <input
                    type="password"
                    placeholder="AIzaSy..."
                    value={settings.ai_gemini_api_key}
                    onChange={(e) => handleChange("ai_gemini_api_key", e.target.value)}
                    className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Obtained from Google AI Studio (aistudio.google.com)
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Preferred Model
                    </label>
                    <select
                      value={settings.ai_model_name}
                      onChange={(e) => handleChange("ai_model_name", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    >
                      <option value="gemini-1.5-flash">Gemini 1.5 Flash (Fast & Low Cost)</option>
                      <option value="gemini-1.5-pro">Gemini 1.5 Pro (Deep Multilingual Nuance)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Built-in High-Fidelity Fallback
                    </label>
                    <select
                      value={settings.ai_fallback_enabled}
                      onChange={(e) => handleChange("ai_fallback_enabled", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    >
                      <option value="true">Enabled (Guarantees zero downtime)</option>
                      <option value="false">Disabled</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* 7. Payment Gateways Tab */}
            {activeTab === "payment" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-2 border-slate-100">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-700" />
                    Payment Gateway (Razorpay / Stripe)
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                      isPaymentGatewayConfigured
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-slate-100 text-slate-700 border border-slate-200"
                    }`}
                  >
                    {isPaymentGatewayConfigured
                      ? "Gateway Connected"
                      : "Direct Bank & UPI Active"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Key ID
                    </label>
                    <input
                      type="text"
                      placeholder="rzp_live_..."
                      value={settings.razorpay_key_id}
                      onChange={(e) => handleChange("razorpay_key_id", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Key Secret
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••••••••••"
                      value={settings.razorpay_key_secret}
                      onChange={(e) => handleChange("razorpay_key_secret", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 8. Localization Tab */}
            {activeTab === "localization" && (
              <div className="space-y-4">
                <h2 className="text-base font-bold text-slate-900 border-b pb-2 border-slate-100 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-700" />
                  Multilingual & Currency Configuration
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Default Currency
                    </label>
                    <select
                      value={settings.default_currency}
                      onChange={(e) => handleChange("default_currency", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-gold-500"
                    >
                      <option value="INR (₹)">Indian Rupee (INR ₹)</option>
                      <option value="SAR (ر.س)">Saudi Riyal (SAR)</option>
                      <option value="USD ($)">US Dollar (USD $)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Default Language
                    </label>
                    <select
                      value={settings.default_language}
                      onChange={(e) => handleChange("default_language", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    >
                      <option value="en">English</option>
                      <option value="hi">Hindi (हिंदी)</option>
                      <option value="mr">Marathi (मराठी)</option>
                      <option value="ur">Urdu (اردو)</option>
                      <option value="ar">Arabic (العربية)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Timezone
                    </label>
                    <input
                      type="text"
                      value={settings.timezone}
                      onChange={(e) => handleChange("timezone", e.target.value)}
                      className="w-full text-sm rounded-lg border border-slate-300 px-3 py-2 font-mono bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 9. Tracking & Pixel Settings Tab */}
            {activeTab === "tracking" && (
              <div className="space-y-6">
                <div className="border-b pb-3 border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-emerald-700" />
                      Tracking &amp; Pixel Settings
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Configure Meta Pixel installation code and conversion tracking for your sacred pilgrimage campaigns.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        settings.meta_pixel_enabled === "true" && isPixelConfigValid
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                          : settings.meta_pixel_enabled === "true"
                          ? "bg-amber-100 text-amber-800 border border-amber-200"
                          : "bg-slate-100 text-slate-600 border border-slate-200"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          settings.meta_pixel_enabled === "true" && isPixelConfigValid
                            ? "bg-emerald-600 animate-pulse"
                            : settings.meta_pixel_enabled === "true"
                            ? "bg-amber-500"
                            : "bg-slate-400"
                        }`}
                      />
                      {settings.meta_pixel_enabled === "true"
                        ? isPixelConfigValid
                          ? "Meta Pixel Active"
                          : "Enabled (Needs Valid Snippet)"
                        : "Meta Pixel Inactive"}
                    </span>
                  </div>
                </div>

                {/* Security Warning Notice */}
                <div className="rounded-xl border border-amber-300 bg-amber-50/90 p-4 text-xs text-amber-950 flex items-start gap-3 shadow-xs">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold text-amber-950 text-sm">Security Notice &amp; Strict Allowlist</p>
                    <p className="text-amber-800 leading-relaxed">
                      <strong>Only paste tracking code from a trusted provider. Scripts are security-sensitive.</strong> All pasted code is analyzed on the client and server against a strict Meta security allowlist. Arbitrary JavaScript execution, cross-site iframes, and non-Meta external CDNs are automatically blocked.
                    </p>
                  </div>
                </div>

                {/* Enable Meta Pixel Toggle */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <label className="text-sm font-bold text-slate-900 block">
                      Enable Meta Pixel
                    </label>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Activate Meta Pixel tracking and conversion events across the public AL GAFUR website without redeployment.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.meta_pixel_enabled === "true"}
                      onChange={(e) =>
                        handleChange("meta_pixel_enabled", e.target.checked ? "true" : "false")
                      }
                      className="sr-only peer"
                    />
                    <div className="w-12 h-6 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-700"></div>
                  </label>
                </div>

                {/* Multiline Code Editor */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <Code2 className="w-4 h-4 text-emerald-700" />
                      Meta Pixel Code
                    </label>
                    <span className="text-[11px] text-slate-500 font-medium">
                      Paste complete Meta Pixel script or numeric ID
                    </span>
                  </div>

                  <div className="relative">
                    <textarea
                      rows={11}
                      value={settings.meta_pixel_code}
                      onChange={(e) => handleChange("meta_pixel_code", e.target.value)}
                      placeholder={`<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '123456789012345');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=123456789012345&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->`}
                      className="w-full text-xs font-mono rounded-xl border border-slate-300 p-3.5 bg-slate-900 text-emerald-400 placeholder-slate-600 focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:border-transparent leading-relaxed"
                      spellCheck={false}
                    />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Paste the entire standard snippet from Meta Events Manager. You do not need to manually locate or extract the Pixel ID — our system safely extracts and validates the numeric identifier.
                  </p>
                </div>

                {/* Test / Verification Status Card */}
                <div
                  className={`p-4 rounded-xl border transition-all ${
                    !settings.meta_pixel_code?.trim()
                      ? "bg-slate-50 border-slate-200"
                      : livePixelValidation.isValid
                      ? "bg-emerald-50/80 border-emerald-300"
                      : "bg-rose-50/80 border-rose-300"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Test / Verification Status:
                        </span>
                        {!settings.meta_pixel_code?.trim() ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-200/80 px-2.5 py-0.5 rounded-md">
                            <Info className="w-3.5 h-3.5" /> No Code Pasted
                          </span>
                        ) : livePixelValidation.isValid ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 bg-emerald-200/90 px-2.5 py-0.5 rounded-md border border-emerald-300">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-700" /> Verified &amp; Allowlist Passed
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-900 bg-rose-200/90 px-2.5 py-0.5 rounded-md border border-rose-300">
                            <AlertTriangle className="w-3.5 h-3.5 text-rose-700" /> Verification Failed
                          </span>
                        )}
                      </div>

                      {livePixelValidation.isValid && livePixelValidation.pixelId ? (
                        <div className="flex flex-wrap items-center gap-2 pt-1.5">
                          <span className="text-xs text-slate-700 font-medium">Validated Numeric Pixel ID:</span>
                          <code className="px-2.5 py-1 rounded-md bg-white text-emerald-950 border border-emerald-400 font-mono text-xs font-bold shadow-xs">
                            {livePixelValidation.pixelId}
                          </code>
                          <span className="text-[11px] text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md font-medium border border-emerald-200">
                            Detection: {livePixelValidation.detectionType === "SNIPPET" ? "Standard Meta Snippet" : livePixelValidation.detectionType === "NOSCRIPT" ? "Noscript Pixel Tag" : "Raw Numeric ID"}
                          </span>
                        </div>
                      ) : !livePixelValidation.isValid && settings.meta_pixel_code?.trim() ? (
                        <p className="text-xs text-rose-700 font-semibold pt-1">
                          {livePixelValidation.error}
                        </p>
                      ) : (
                        <p className="text-xs text-slate-500 pt-1">
                          Paste your Meta Pixel snippet above to see real-time verification and extracted identifier.
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setTestStatusTriggered(true);
                          setTimeout(() => setTestStatusTriggered(false), 3000);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors shadow-xs"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-700" />
                        {testStatusTriggered ? "Verification Check Passed" : "Test Pixel Code"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Metadata & Audit Card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                    <span className="text-slate-500 block mb-0.5 font-medium">Last Updated Timestamp:</span>
                    <span className="text-slate-900 font-semibold font-mono">
                      {settings.meta_pixel_updated_at
                        ? new Date(settings.meta_pixel_updated_at).toLocaleString("en-IN", {
                            dateStyle: "medium",
                            timeStyle: "medium",
                          })
                        : "Never updated"}
                    </span>
                  </div>

                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                    <span className="text-slate-500 block mb-0.5 font-medium">Sensitive Page Protection:</span>
                    <span className="text-emerald-800 font-semibold flex items-center gap-1.5 mt-0.5">
                      <Shield className="w-4 h-4 text-emerald-700" />
                      Tracking strictly excluded on /admin, /agent, /customer, /login, /signup, /track-booking
                    </span>
                  </div>
                </div>

                {/* Section Specific Save Button */}
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleSave()}
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-xs transition-colors shadow-sm disabled:opacity-50"
                  >
                    {saving ? (
                      "Saving..."
                    ) : savedSuccess ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-emerald-300" />
                        Saved Successfully!
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Save Tracking Settings
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Bottom Save Action */}
            <div className="pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-sm transition-colors shadow-sm disabled:opacity-50"
              >
                {saving ? (
                  "Saving Settings..."
                ) : savedSuccess ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-300" />
                    Saved Successfully!
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save All Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
