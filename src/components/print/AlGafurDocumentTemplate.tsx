"use client";

import React from "react";
import { MapPin, Check, Building2, Plane, Users, CheckCircle2, XCircle, CalendarDays } from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";
import type { PackageSnapshotData } from "@/lib/package-snapshot";

export interface DocumentPilgrimRow {
  srNo: number;
  name: string;
  passportNo?: string;
  contactNo?: string;
  amount?: number | string;
}

export interface DocumentQuotationRow {
  srNo: number;
  description: string;
  occupancy?: string;
  count: number;
  rate: number;
  amount: number;
}

export interface AlGafurDocumentProps {
  mode: "QUOTATION" | "INVOICE";
  documentNumber: string;
  dateLabel: string;
  validUntilLabel?: string | null;
  customerName: string;
  customerPhone?: string | null;
  customerCity?: string | null;
  packageName: string;
  staySplit?: string | null;
  airlines?: string | null;
  departure?: string | null;
  arrival?: string | null;
  days?: number | string | null;
  paymentMode?: string | null; // "BANK_TRANSFER" | "CASH" | "MIXED"
  pilgrimRows?: DocumentPilgrimRow[];
  quotationRows?: DocumentQuotationRow[];
  subtotal: number;
  discountAmount?: number;
  discountReason?: string | null;
  gstAmount?: number;
  additionalCharges?: number;
  additionalChargesNote?: string | null;
  totalBillAmount: number;
  advanceAmount?: number;
  paidAmount?: number;
  remainingAmount?: number;
  specialNotes?: string | null;
  terms?: string | null;
  packageSnapshot?: PackageSnapshotData | null;
  includePackageAnnex?: boolean;
  siteSettings?: Record<string, string>;
}

const DEFAULT_OFFICE_ADDRESS =
  "Anand Heights, Opp Bank of Maharashtra, Parner-Supa Road Parner, Dist. Ahilyanagar, Maharashtra (India) 414302";

export default function AlGafurDocumentTemplate({
  mode,
  documentNumber,
  dateLabel,
  validUntilLabel,
  customerName,
  customerPhone,
  customerCity,
  packageName,
  staySplit,
  airlines,
  departure,
  arrival,
  days,
  paymentMode,
  pilgrimRows = [],
  quotationRows = [],
  subtotal,
  discountAmount = 0,
  discountReason,
  gstAmount = 0,
  additionalCharges = 0,
  additionalChargesNote,
  totalBillAmount,
  advanceAmount = 0,
  paidAmount = 0,
  remainingAmount = 0,
  specialNotes,
  terms,
  packageSnapshot = null,
  includePackageAnnex = true,
  siteSettings = {},
}: AlGafurDocumentProps) {
  const isInvoice = mode === "INVOICE";

  const isBankSelected =
    paymentMode === "BANK_TRANSFER" ||
    paymentMode === "BOTH" ||
    paymentMode === "MIXED";
  const isCashSelected =
    paymentMode === "CASH" ||
    paymentMode === "BOTH" ||
    paymentMode === "MIXED";

  const primaryColor = siteSettings.document_primary_color || "#0A2240";
  const accentColor = siteSettings.document_accent_color || "#C89D3C";
  const bgColor = siteSettings.document_bg_color || "#FAF3E0";
  const officialLogoUrl =
    siteSettings.site_logo || siteSettings.header_logo || "/brand/logo-card.jpg";
  const directorSignatureUrl = siteSettings.director_signature_url || "";

  // Ensure minimum 8 clean rows for Invoice / Booking Receipt
  const paddedPilgrims: DocumentPilgrimRow[] = Array.from(
    { length: Math.max(8, pilgrimRows.length) },
    (_, i) =>
      pilgrimRows[i] || {
        srNo: i + 1,
        name: "",
        passportNo: "",
        contactNo: "",
        amount: "",
      }
  );

  const bankAccountName =
    siteSettings.bank_account_name ||
    siteSettings.company_name ||
    "AL GAFUR INTERNATIONAL TOURS AND TRAVELS";
  const bankName = siteSettings.bank_name || "HDFC Bank Limited";
  const bankAccountNumber = siteSettings.bank_account_number || "50200088991234";
  const bankIfsc = siteSettings.bank_ifsc || "HDFC0000123";
  const bankBranch = siteSettings.bank_branch || "Parner Branch, Ahilyanagar";
  const bankUpi = siteSettings.bank_upi || "algafurtours@hdfcbank";

  const officeAddress =
    siteSettings.office_address ||
    siteSettings.company_address ||
    DEFAULT_OFFICE_ADDRESS;

  return (
    <div
      id="printable-document"
      className="mx-auto max-w-[820px] space-y-6 print:space-y-0"
      style={
        {
          "--doc-primary": primaryColor,
          "--doc-accent": accentColor,
          "--doc-bg": bgColor,
          color: primaryColor,
          fontFamily: "Georgia, 'Times New Roman', serif",
        } as React.CSSProperties
      }
    >
      {/* PAGE 1: OFFICIAL QUOTATION / BOOKING RECEIPT */}
      <div
        className="print-page print-area relative overflow-hidden shadow-xl border-2"
        style={{ backgroundColor: bgColor, borderColor: accentColor }}
      >
      {/* Ornamental Gold Double Inner Border */}
      <div className="m-1.5 border relative" style={{ borderColor: accentColor }}>
        {/* Corner Filigree Accents */}
        <div className="pointer-events-none absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4" style={{ borderColor: accentColor }} />
        <div className="pointer-events-none absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4" style={{ borderColor: accentColor }} />
        <div className="pointer-events-none absolute bottom-10 left-0 w-6 h-6 border-b-4 border-l-4" style={{ borderColor: accentColor }} />
        <div className="pointer-events-none absolute bottom-10 right-0 w-6 h-6 border-b-4 border-r-4" style={{ borderColor: accentColor }} />

        {/* TOP HEADER */}
        <div className="px-5 pt-2.5 pb-2 text-center space-y-1">
          {/* Navy Top Tagline Pill */}
          <div className="flex justify-center">
            <div
              className="px-5 py-0.5 rounded-full text-[10.5px] font-semibold tracking-wide text-[#F3D57F] shadow-xs border"
              style={{ backgroundColor: primaryColor, borderColor: accentColor }}
            >
              एक सफर जिंदगी में तबदीली लानेवाला... इंशाअल्लाह
            </div>
          </div>

          {/* Official AL-GAFUR Header Logo & Branding */}
          <div className="pt-0.5 flex flex-col items-center justify-center">
            {siteSettings.site_logo || siteSettings.header_logo ? (
              <img
                src={officialLogoUrl}
                alt="AL GAFUR INTERNATIONAL TOURS AND TRAVELS"
                className="h-12 w-auto max-w-[200px] object-contain mx-auto"
              />
            ) : (
              <BrandLogo
                variant="light"
                size="sm"
                href=""
                showSubheading={false}
                companyName="AL-GAFUR"
              />
            )}
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase mt-0.5" style={{ color: primaryColor }}>
              &mdash; International Tours And Travels &mdash;
            </p>
          </div>

          {/* Document Title with Flanking Gold Lines */}
          <div className="flex items-center justify-center gap-3 pt-0.5">
            <div className="h-[1.5px] flex-1 max-w-[140px]" style={{ background: `linear-gradient(to right, transparent, ${accentColor})` }} />
            <h2
              className="text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase px-3 py-0.5 border rounded"
              style={{ color: primaryColor, borderColor: accentColor, backgroundColor: "#FDF9EE" }}
            >
              {isInvoice ? "BOOKING RECEIPT / INVOICE" : "QUOTATION / ESTIMATE"}
            </h2>
            <div className="h-[1.5px] flex-1 max-w-[140px]" style={{ background: `linear-gradient(to left, transparent, ${accentColor})` }} />
          </div>
        </div>

        {/* META & PAYMENT MODE BLOCK */}
        <div
          className="mx-5 mb-3 rounded-lg border border-[#C89D3C] px-4 py-3 text-xs"
          style={{ backgroundColor: "#FDF9EE", fontFamily: "system-ui, sans-serif" }}
        >
          <div className="flex items-center justify-between border-b border-[#C89D3C]/40 pb-1.5 mb-2">
            <span className="font-extrabold uppercase tracking-wider text-[11px] text-[#0A2240]">
              {isInvoice ? "Booking Details" : "Quotation Details"}
            </span>
            <span className="font-mono font-bold text-xs text-[#0A2240]">
              {isInvoice ? "Receipt / Invoice No:" : "Quote Ref:"}{" "}
              <span className="text-[#8C6214]">{documentNumber}</span>
            </span>
          </div>

          <div className="grid grid-cols-12 gap-x-4 gap-y-1.5 text-[11.5px]">
            {/* Left Column */}
            <div className="col-span-7 space-y-1">
              <div className="flex gap-2">
                <span className="font-bold text-[#0A2240] w-28 shrink-0">
                  {isInvoice ? "Booking Date :" : "Quote Date :"}
                </span>
                <span className="text-slate-800 font-medium">
                  {dateLabel}
                  {!isInvoice && validUntilLabel ? ` (Valid Until: ${validUntilLabel})` : ""}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-[#0A2240] w-28 shrink-0">
                  Pilgrim / Client :
                </span>
                <span className="text-slate-900 font-bold">
                  {customerName}
                  {customerPhone ? ` (${customerPhone})` : ""}
                  {customerCity ? ` — ${customerCity}` : ""}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-[#0A2240] w-28 shrink-0">Package :</span>
                <span className="text-slate-900 font-semibold">
                  {packageName}
                  {staySplit ? ` (${staySplit})` : ""}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-[#0A2240] w-28 shrink-0">Airlines :</span>
                <span className="text-slate-800">{airlines || "Saudi / Air India (Direct)"}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-[#0A2240] w-28 shrink-0">
                  Departure / Arr :
                </span>
                <span className="text-slate-800">
                  {departure || "Mumbai (BOM)"} &rarr; {arrival || "Jeddah / Madinah"}
                </span>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-span-5 space-y-1.5 border-l border-[#C89D3C]/40 pl-3">
              <div className="flex justify-between">
                <span className="font-bold text-[#0A2240]">Total Days :</span>
                <span className="font-extrabold text-[#0A2240]">
                  {days ? `${days} Days` : "15 Days"}
                </span>
              </div>

              <div className="pt-1">
                <span className="font-bold text-[#0A2240] block mb-1">
                  Payment Mode :
                </span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-4 h-4 rounded-xs border border-[#0A2240] flex items-center justify-center bg-white"
                    >
                      {isBankSelected && <Check className="w-3 h-3 text-[#0A2240] stroke-[3]" />}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-800">
                      Bank Account Transfer
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-4 h-4 rounded-xs border border-[#0A2240] flex items-center justify-center bg-white"
                    >
                      {isCashSelected && <Check className="w-3 h-3 text-[#0A2240] stroke-[3]" />}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-800">Cash</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STRUCTURED DATA TABLE */}
        <div className="mx-5 mb-3 overflow-hidden rounded-lg border border-[#0A2240]">
          {isInvoice ? (
            <table
              className="w-full text-[11.5px] border-collapse"
              style={{ fontFamily: "system-ui, sans-serif" }}
            >
              <thead>
                <tr style={{ backgroundColor: "#0A2240", color: "#FFFFFF" }}>
                  <th className="py-2 px-2.5 text-center border-r border-[#C89D3C]/40 w-14">
                    Sr. No.
                  </th>
                  <th className="py-2 px-3 text-left border-r border-[#C89D3C]/40">
                    Name of Haji (Pilgrim)
                  </th>
                  <th className="py-2 px-3 text-center border-r border-[#C89D3C]/40 w-32">
                    Passport No
                  </th>
                  <th className="py-2 px-3 text-center border-r border-[#C89D3C]/40 w-32">
                    Contact No
                  </th>
                  <th className="py-2 px-3 text-right w-28">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {paddedPilgrims.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-t border-[#C89D3C]/50"
                    style={{ backgroundColor: idx % 2 === 0 ? "#FDF9EE" : "#FAF3E0" }}
                  >
                    <td className="py-1.5 px-2.5 text-center font-semibold border-r border-[#C89D3C]/40 h-7">
                      {row.srNo}
                    </td>
                    <td className="py-1.5 px-3 font-semibold text-[#0A2240] border-r border-[#C89D3C]/40">
                      {row.name}
                    </td>
                    <td className="py-1.5 px-3 text-center font-mono text-slate-800 border-r border-[#C89D3C]/40">
                      {row.passportNo || ""}
                    </td>
                    <td className="py-1.5 px-3 text-center font-mono text-slate-800 border-r border-[#C89D3C]/40">
                      {row.contactNo || ""}
                    </td>
                    <td className="py-1.5 px-3 text-right font-semibold text-[#0A2240]">
                      {row.amount !== "" && row.amount !== undefined && Number(row.amount) > 0
                        ? `₹${Number(row.amount).toLocaleString("en-IN")}`
                        : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table
              className="w-full text-[11.5px] border-collapse"
              style={{ fontFamily: "system-ui, sans-serif" }}
            >
              <thead>
                <tr style={{ backgroundColor: "#0A2240", color: "#FFFFFF" }}>
                  <th className="py-2 px-2.5 text-center border-r border-[#C89D3C]/40 w-14">
                    Sr. No.
                  </th>
                  <th className="py-2 px-3 text-left border-r border-[#C89D3C]/40">
                    Particulars / Pilgrim Category
                  </th>
                  <th className="py-2 px-3 text-center border-r border-[#C89D3C]/40 w-24">
                    Pax Count
                  </th>
                  <th className="py-2 px-3 text-right border-r border-[#C89D3C]/40 w-28">
                    Rate (₹)
                  </th>
                  <th className="py-2 px-3 text-right w-32">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {quotationRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-t border-[#C89D3C]/50"
                    style={{ backgroundColor: idx % 2 === 0 ? "#FDF9EE" : "#FAF3E0" }}
                  >
                    <td className="py-2 px-2.5 text-center font-semibold border-r border-[#C89D3C]/40">
                      {row.srNo}
                    </td>
                    <td className="py-2 px-3 font-semibold text-[#0A2240] border-r border-[#C89D3C]/40">
                      {row.description}
                      {row.occupancy ? (
                        <span className="ml-1.5 text-[10px] font-normal text-slate-600">
                          ({row.occupancy})
                        </span>
                      ) : null}
                    </td>
                    <td className="py-2 px-3 text-center font-bold border-r border-[#C89D3C]/40">
                      {row.count}
                    </td>
                    <td className="py-2 px-3 text-right border-r border-[#C89D3C]/40">
                      ₹{Number(row.rate).toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-[#0A2240]">
                      ₹{Number(row.amount).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* FINANCIAL SUMMARY + BANKING BOX + SIGNATURE FOOTER */}
        <div
          className="mx-5 mb-4 grid grid-cols-12 gap-3 items-stretch text-[11px]"
          style={{ fontFamily: "system-ui, sans-serif" }}
        >
          {/* Left Financial Totals */}
          <div
            className="col-span-5 rounded-lg border border-[#C89D3C] p-3 flex flex-col justify-between space-y-1.5"
            style={{ backgroundColor: "#FDF9EE" }}
          >
            <div className="space-y-1">
              {discountAmount > 0 && (
                <>
                  <div className="flex justify-between text-slate-700">
                    <span>Gross Subtotal :</span>
                    <span className="font-semibold">
                      ₹{Number(subtotal).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between text-emerald-800 font-semibold">
                    <span>
                      Discount{discountReason ? ` (${discountReason})` : ""} :
                    </span>
                    <span>-₹{Number(discountAmount).toLocaleString("en-IN")}</span>
                  </div>
                </>
              )}
              {gstAmount > 0 && (
                <div className="flex justify-between text-slate-700">
                  <span>GST / Compliance Tax :</span>
                  <span className="font-semibold">
                    +₹{Number(gstAmount).toLocaleString("en-IN")}
                  </span>
                </div>
              )}
              {additionalCharges > 0 && (
                <div className="flex justify-between text-slate-700">
                  <span>
                    Add-on{additionalChargesNote ? ` (${additionalChargesNote})` : ""} :
                  </span>
                  <span className="font-semibold">
                    +₹{Number(additionalCharges).toLocaleString("en-IN")}
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center pt-1 border-t border-[#C89D3C]/40 font-extrabold text-xs text-[#0A2240]">
                <span>Total Bill Amount :</span>
                <span>₹{Number(totalBillAmount).toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between text-slate-800">
                <span className="font-semibold">
                  {isInvoice ? "Advance Amount :" : "Token Advance Req. :"}
                </span>
                <span className="font-bold">
                  ₹{Number(advanceAmount).toLocaleString("en-IN")}
                </span>
              </div>

              {isInvoice && (
                <div className="flex justify-between text-emerald-800 font-bold">
                  <span>Paid Amount :</span>
                  <span>₹{Number(paidAmount).toLocaleString("en-IN")}</span>
                </div>
              )}

              <div className="flex justify-between items-center pt-1 border-t border-[#C89D3C]/40 font-extrabold text-xs text-rose-800">
                <span>Remaining Amount :</span>
                <span>₹{Number(remainingAmount).toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>

          {/* Center Agency Banking Box */}
          <div
            className="col-span-4 rounded-lg border border-[#C89D3C] p-3 space-y-1 text-[10px]"
            style={{ backgroundColor: "#FDF9EE" }}
          >
            <p className="font-extrabold uppercase tracking-wider text-[#0A2240] border-b border-[#C89D3C]/40 pb-1">
              Official Bank Details
            </p>
            <p className="font-bold text-[#0A2240] leading-tight">{bankAccountName}</p>
            <p className="text-slate-700">
              <strong>Bank:</strong> {bankName}
            </p>
            <p className="text-slate-700 font-mono">
              <strong>A/C:</strong> {bankAccountNumber}
            </p>
            <p className="text-slate-700 font-mono">
              <strong>IFSC:</strong> {bankIfsc}
            </p>
            <p className="text-slate-700">
              <strong>Branch:</strong> {bankBranch}
            </p>
            <p className="text-slate-800 font-mono">
              <strong>UPI:</strong> {bankUpi}
            </p>
          </div>

          {/* Right Signature Block */}
          <div className="col-span-3 flex flex-col justify-between items-center text-center p-1.5">
            {siteSettings.site_logo || siteSettings.header_logo ? (
              <img
                src={officialLogoUrl}
                alt="AL-GAFUR Stamp"
                className="h-7 w-auto object-contain opacity-90"
              />
            ) : (
              <div
                className="text-[9.5px] font-bold uppercase tracking-wider border rounded-full px-2.5 py-0.5 bg-[#F5E9C9]"
                style={{ color: accentColor, borderColor: accentColor }}
              >
                AL-GAFUR
              </div>
            )}
            <div className="w-full pt-2">
              {directorSignatureUrl && (
                <img
                  src={directorSignatureUrl}
                  alt="Authorised Signature"
                  className="h-11 max-w-[130px] object-contain mx-auto mb-0.5"
                />
              )}
              <div className="border-b mb-1" style={{ borderColor: primaryColor }} />
              <p className="text-[9.5px] text-slate-600">Authorised Signature</p>
              <p className="text-[10px] font-extrabold leading-tight mt-0.5" style={{ color: primaryColor }}>
                DR. MUDASSEER RAFIK SAYYED
              </p>
              <p className="text-[10.5px] font-extrabold font-mono" style={{ color: accentColor }}>
                8793939393
              </p>
            </div>
          </div>
        </div>

        {/* Optional Notes & Terms Line */}
        {(specialNotes || terms) && (
          <div
            className="mx-5 mb-2 px-3 py-1 rounded border text-[9.5px] text-slate-700"
            style={{ backgroundColor: "#FDF9EE", borderColor: accentColor, fontFamily: "system-ui, sans-serif" }}
          >
            {specialNotes && (
              <p>
                <strong>Notes:</strong> {specialNotes}
              </p>
            )}
            {terms && (
              <p>
                <strong>Terms:</strong> {terms}
              </p>
            )}
          </div>
        )}

        {/* BOTTOM NAVY CURVED ADDRESS BAR */}
        <div
          className="px-5 py-2 text-center text-white flex items-center justify-center gap-2 rounded-t-2xl mx-2"
          style={{ backgroundColor: primaryColor, fontFamily: "system-ui, sans-serif" }}
        >
          <MapPin className="w-3.5 h-3.5 text-[#F3D57F] shrink-0" />
          <span className="text-[10.5px] font-medium tracking-wide text-[#FAF3E0]">
            {officeAddress}
          </span>
        </div>
      </div>
      </div>

      {/* PAGE 2: PACKAGE DETAILS, HOTELS, INCLUSIONS & ITINERARY ANNEXURE */}
      {includePackageAnnex && packageSnapshot && (
        <div
          className="print-page page-break print-area relative overflow-hidden shadow-xl border-2"
          style={{ backgroundColor: bgColor, borderColor: accentColor }}
        >
          <div className="m-1.5 border relative flex flex-col justify-between min-h-[278mm]" style={{ borderColor: accentColor }}>
            <div>
              {/* Top Bar */}
              <div className="px-5 pt-2.5 pb-2 border-b flex items-center justify-between gap-4" style={{ borderColor: accentColor }}>
                <div className="flex items-center gap-3">
                  {siteSettings.site_logo || siteSettings.header_logo ? (
                    <img
                      src={officialLogoUrl}
                      alt="AL GAFUR"
                      className="h-9 w-auto object-contain"
                    />
                  ) : (
                    <BrandLogo variant="light" size="sm" href="" showSubheading={false} companyName="AL-GAFUR" />
                  )}
                  <div>
                    <h2 className="text-sm font-extrabold uppercase tracking-wider" style={{ color: primaryColor }}>
                      {packageSnapshot.name}
                    </h2>
                    <p className="text-[10px] font-semibold text-slate-600" style={{ fontFamily: "system-ui, sans-serif" }}>
                      Package Brochure &amp; Itinerary Annexure &bull; Ref: {documentNumber}
                    </p>
                  </div>
                </div>
                <div className="text-right text-[10px]" style={{ fontFamily: "system-ui, sans-serif" }}>
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full font-bold text-[#F3D57F]"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {packageSnapshot.durationDays} Days ({packageSnapshot.makkahNights}N Makkah / {packageSnapshot.madinahNights}N Madinah)
                  </span>
                  <p className="text-slate-700 mt-0.5 font-medium">
                    <Plane className="w-3 h-3 inline mr-1" />
                    {packageSnapshot.airline} ({packageSnapshot.flightType}) &bull; {packageSnapshot.baggage}
                  </p>
                </div>
              </div>

              {/* Hotels Grid */}
              <div className="px-4 py-2.5 grid grid-cols-2 gap-3 text-[10.5px]" style={{ fontFamily: "system-ui, sans-serif" }}>
                <div className="rounded-lg border p-2.5" style={{ backgroundColor: "#FDF9EE", borderColor: accentColor }}>
                  <p className="font-extrabold uppercase text-[9.5px] flex items-center gap-1" style={{ color: primaryColor }}>
                    <Building2 className="w-3 h-3" /> Makkah Al-Mukarramah ({packageSnapshot.makkahNights} Nights)
                  </p>
                  <p className="font-bold text-slate-900 mt-0.5">
                    {packageSnapshot.makkahHotelName} ({packageSnapshot.makkahStars}★)
                  </p>
                  <p className="text-[10px] text-slate-600">
                    Distance: {packageSnapshot.makkahDistance} &bull; Meals: {packageSnapshot.mealPlan}
                  </p>
                </div>
                <div className="rounded-lg border p-2.5" style={{ backgroundColor: "#FDF9EE", borderColor: accentColor }}>
                  <p className="font-extrabold uppercase text-[9.5px] flex items-center gap-1" style={{ color: primaryColor }}>
                    <Building2 className="w-3 h-3" /> Madinah Al-Munawwarah ({packageSnapshot.madinahNights} Nights)
                  </p>
                  <p className="font-bold text-slate-900 mt-0.5">
                    {packageSnapshot.madinahHotelName} ({packageSnapshot.madinahStars}★)
                  </p>
                  <p className="text-[10px] text-slate-600">
                    Distance: {packageSnapshot.madinahDistance} &bull; Meals: {packageSnapshot.mealPlan}
                  </p>
                </div>
              </div>

              {/* Spiritual Guides & Ziyarat Strip */}
              <div className="mx-4 mb-2.5 rounded-lg border px-3 py-2 text-[10px] space-y-1" style={{ backgroundColor: "#FDF9EE", borderColor: accentColor, fontFamily: "system-ui, sans-serif" }}>
                <p className="flex items-center gap-1.5">
                  <Users className="w-3 h-3 shrink-0" style={{ color: primaryColor }} />
                  <strong>Spiritual Guides &amp; Group Scholars:</strong>{" "}
                  <span>{packageSnapshot.guides.map((g) => g.name).join(" • ")}</span>
                </p>
                {(packageSnapshot.makkahZiyarat.length > 0 || packageSnapshot.madinahZiyarat.length > 0) && (
                  <p>
                    <strong>Holy Ziyarat Landmarks:</strong>{" "}
                    {[...packageSnapshot.makkahZiyarat.slice(0, 5), ...packageSnapshot.madinahZiyarat.slice(0, 5)].join(", ")}
                  </p>
                )}
              </div>

              {/* Inclusions vs Exclusions */}
              <div className="px-4 mb-2.5 grid grid-cols-2 gap-3 text-[10px]" style={{ fontFamily: "system-ui, sans-serif" }}>
                <div className="rounded-lg border p-2.5" style={{ backgroundColor: "#FDF9EE", borderColor: accentColor }}>
                  <p className="font-extrabold uppercase text-[9.5px] text-emerald-900 mb-1">
                    ✓ Included in Package
                  </p>
                  <ul className="space-y-0.5 text-slate-700">
                    {packageSnapshot.inclusions.slice(0, 8).map((inc, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border p-2.5" style={{ backgroundColor: "#FDF9EE", borderColor: accentColor }}>
                  <p className="font-extrabold uppercase text-[9.5px] text-rose-900 mb-1">
                    ✕ Not Included (Exclusions)
                  </p>
                  <ul className="space-y-0.5 text-slate-700">
                    {packageSnapshot.exclusions.slice(0, 8).map((exc, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <XCircle className="w-3 h-3 text-rose-600 shrink-0 mt-0.5" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Compact 2-Column Day-by-Day Itinerary */}
              {packageSnapshot.showItinerary && packageSnapshot.itineraries.length > 0 && (
                <div className="px-4 mb-2" style={{ fontFamily: "system-ui, sans-serif" }}>
                  <p className="font-extrabold uppercase text-[10px] flex items-center gap-1 mb-1.5" style={{ color: primaryColor }}>
                    <CalendarDays className="w-3.5 h-3.5" /> Day-by-Day Pilgrimage Schedule
                  </p>
                  <div className="grid grid-cols-2 gap-1.5 text-[9px]">
                    {packageSnapshot.itineraries.slice(0, 20).map((day) => (
                      <div
                        key={day.dayNumber}
                        className="rounded border px-2 py-1 flex items-start gap-1.5"
                        style={{ backgroundColor: "#FDF9EE", borderColor: accentColor }}
                      >
                        <span
                          className="px-1.5 py-0.5 rounded font-bold text-[#F3D57F] shrink-0 text-[8.5px]"
                          style={{ backgroundColor: primaryColor }}
                        >
                          D{String(day.dayNumber).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">{day.title}</p>
                          <p className="text-slate-600 truncate">{day.location}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Footer Bar */}
            <div
              className="px-5 py-2 text-center text-white flex items-center justify-between gap-2 rounded-t-xl mx-2 text-[9.5px]"
              style={{ backgroundColor: primaryColor, fontFamily: "system-ui, sans-serif" }}
            >
              <span className="truncate text-[#FAF3E0]">{officeAddress}</span>
              <span className="font-bold text-[#F3D57F] shrink-0">
                DR. MUDASSEER RAFIK SAYYED &bull; 8793939393
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
