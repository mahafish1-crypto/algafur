import { parseZiyaratLandmarks } from "@/lib/ziyarat-helpers";
import { DEFAULT_SCHOLARS, parseAssignedGuides } from "@/lib/constants/scholars";

export interface PackageSnapshotData {
  name: string;
  type?: string;
  durationDays: number;
  makkahNights: number;
  madinahNights: number;
  makkahHotelName: string;
  makkahStars: number;
  makkahDistance: string;
  madinahHotelName: string;
  madinahStars: number;
  madinahDistance: string;
  airline: string;
  flightType: string;
  departureCity: string;
  departureAirport: string;
  arrivalAirport: string;
  baggage: string;
  mealPlan: string;
  inclusions: string[];
  exclusions: string[];
  makkahZiyarat: string[];
  madinahZiyarat: string[];
  guides: Array<{ name: string; role?: string }>;
  showItinerary: boolean;
  itineraries: Array<{
    dayNumber: number;
    title: string;
    location: string;
    activities?: string;
  }>;
}

export function buildPackageSnapshot(pkg: any): PackageSnapshotData | null {
  if (!pkg) return null;

  const rawInclusions: any[] = Array.isArray(pkg.inclusions) ? pkg.inclusions : [];
  let inclusions = rawInclusions
    .filter((i) => i && i.isIncluded !== false)
    .map((i) => String(i.title || i).trim())
    .filter(Boolean);

  if (inclusions.length === 0 && pkg.features) {
    try {
      const feats =
        typeof pkg.features === "string" ? JSON.parse(pkg.features) : pkg.features;
      if (Array.isArray(feats)) {
        inclusions = feats.map((f: any) => String(f).trim()).filter(Boolean);
      }
    } catch {}
  }

  if (inclusions.length === 0) {
    inclusions = [
      "Return Airfare (Direct / Group Flight)",
      "Saudi Umrah Visa & Medical Insurance",
      "Makkah & Madinah Hotel Accommodations",
      "3-Times Daily Indian Buffet Meals",
      "AC Luxury Bus Transfers & Holy Ziyarat",
      "5 Litres Complimentary Zamzam",
    ];
  }

  let exclusions = rawInclusions
    .filter((i) => i && i.isIncluded === false)
    .map((i) => String(i.title || i).trim())
    .filter(Boolean);

  if (exclusions.length === 0) {
    exclusions = [
      "Personal Laundry & Room Service",
      "Excess Airline Baggage Charges",
      "Private Wheelchair Attendant Fees",
    ];
  }

  const ziyarat = parseZiyaratLandmarks(pkg.highlights);
  const parsedGuides = pkg.assignedGuides
    ? parseAssignedGuides(pkg.assignedGuides)
    : [];
  const guides = (parsedGuides.length > 0 ? parsedGuides : DEFAULT_SCHOLARS).map((g) => ({
    name: g.name,
    role: g.role,
  }));

  const itineraries = Array.isArray(pkg.itineraries)
    ? pkg.itineraries.map((it: any, idx: number) => ({
        dayNumber: it.dayNumber || idx + 1,
        title: String(it.title || `Day ${idx + 1}`),
        location: String(it.location || "Makkah / Madinah"),
        activities: it.activities ? String(it.activities) : "",
      }))
    : [];

  return {
    name: String(pkg.name || "Hajj / Umrah Package"),
    type: pkg.type || "UMRAH",
    durationDays: Number(pkg.durationDays || 15),
    makkahNights: Number(pkg.makkahNights || 8),
    madinahNights: Number(pkg.madinahNights || 7),
    makkahHotelName:
      pkg.makkahHotelName || pkg.makkahHotel?.name || "Diyafa Jamal or similar",
    makkahStars: Number(pkg.makkahHotelRating || pkg.makkahHotel?.starRating || 4),
    makkahDistance:
      pkg.makkahDistance || pkg.makkahHotel?.distanceFromHaram || "500m walking",
    madinahHotelName:
      pkg.madinahHotelName || pkg.madinahHotel?.name || "Ilaf Kuba or similar",
    madinahStars: Number(pkg.madinahHotelRating || pkg.madinahHotel?.starRating || 4),
    madinahDistance:
      pkg.madinahDistance || pkg.madinahHotel?.distanceFromHaram || "400m walking",
    airline: pkg.airline || "Saudi / Air India",
    flightType: pkg.flightType || "DIRECT",
    departureCity: pkg.departureCity || "Mumbai",
    departureAirport: pkg.departureAirport || "BOM",
    arrivalAirport: pkg.arrivalAirport || "JED / MED",
    baggage: pkg.baggage || "2x23kg + 7kg cabin",
    mealPlan: pkg.makkahMealPlan || pkg.madinahMealPlan || "Indian Buffet (3x Daily)",
    inclusions,
    exclusions,
    makkahZiyarat: ziyarat.makkah || [],
    madinahZiyarat: ziyarat.madinah || [],
    guides,
    showItinerary: pkg.showItinerary !== false,
    itineraries,
  };
}
