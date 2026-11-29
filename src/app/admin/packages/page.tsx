import prisma from "@/lib/db";
import AdminPackagesClient from "./AdminPackagesClient";
import { verifyModuleAccess, AccessDeniedView } from "@/lib/rbac-server";

export const revalidate = 0;

export default async function AdminPackagesPage() {
  const { allowed, session } = await verifyModuleAccess("packages");
  if (!allowed) return <AccessDeniedView moduleKey="packages" session={session} />;
  const packages = await prisma.package.findMany({
    take: 100,
    select: {
      id: true,
      name: true,
      slug: true,
      type: true,
      year: true,
      durationDays: true,
      makkahNights: true,
      madinahNights: true,
      basePrice: true,
      priceQuad: true,
      priceTriple: true,
      priceDouble: true,
      departureDate: true,
      departureCity: true,
      hasSpecificDates: true,
      departureCycle: true,
      startDate: true,
      endDate: true,
      makkahHotelName: true,
      madinahHotelName: true,
      totalSeats: true,
      bookedSeats: true,
      status: true,
      isFeatured: true,
      badge: true,
      featuredImage: true,
      createdAt: true,
      _count: { select: { bookings: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return <AdminPackagesClient initialPackages={packages} />;
}

