import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Building2, PlusCircle, LayoutDashboard, User } from "lucide-react";
import { EditProfileButton } from "@/components/EditProfileButton";

export default async function MerchantDashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const userId = (session.user as { id?: string }).id;

  const userProfile = userId
    ? await prisma.user.findUnique({
        where: { id: userId },
        include: { businessProfile: true },
      })
    : null;

  const activeOffers = userId
    ? await prisma.offer.findMany({
        where: { userId, status: { not: "EXPIRED" } },
        orderBy: { createdAt: "desc" },
        take: 10,
      })
    : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-12 w-12 rounded-full bg-lagoon-800 flex items-center justify-center">
            <User className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-lagoon-950">
              {userProfile?.businessProfile?.businessName ?? session.user?.name ?? "Merchant Portal"}
            </h1>
            <p className="text-sm text-ink-muted">{session.user?.email} · {userProfile?.role}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Business Profile Card */}
          <div className="md:col-span-1 rounded-2xl border border-line bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-5 w-5 text-lagoon-700" />
              <h2 className="font-semibold text-ink">Business Profile</h2>
            </div>
            {userProfile?.businessProfile ? (
              <dl className="space-y-2 text-sm">
                <div><dt className="text-ink-muted">Business</dt><dd className="font-medium text-ink">{userProfile.businessProfile.businessName}</dd></div>
                {userProfile.businessProfile.website && <div><dt className="text-ink-muted">Website</dt><dd><a href={userProfile.businessProfile.website} className="text-lagoon-700 underline truncate block" target="_blank">{userProfile.businessProfile.website}</a></dd></div>}
                {userProfile.businessProfile.contactEmail && <div><dt className="text-ink-muted">Contact Email</dt><dd className="font-medium text-ink">{userProfile.businessProfile.contactEmail}</dd></div>}
                {userProfile.businessProfile.phoneNumber && <div><dt className="text-ink-muted">Phone</dt><dd className="font-medium text-ink">{userProfile.businessProfile.phoneNumber}</dd></div>}
              </dl>
            ) : (
              <p className="text-sm text-ink-muted">No business profile yet.</p>
            )}
            <EditProfileButton profile={userProfile?.businessProfile ?? { businessName: userProfile?.name ?? "" }} />
          </div>

          {/* Offers Panel */}
          <div className="md:col-span-2 rounded-2xl border border-line bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <LayoutDashboard className="h-5 w-5 text-lagoon-700" />
                <h2 className="font-semibold text-ink">Your Offers</h2>
              </div>
              <Link
                href="/merchant/new-offer"
                className="flex items-center gap-1.5 rounded-xl bg-lagoon-800 px-4 py-2 text-sm font-semibold text-white hover:bg-lagoon-700 transition"
              >
                <PlusCircle className="h-4 w-4" />
                Add Offer
              </Link>
            </div>

            {activeOffers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <PlusCircle className="h-10 w-10 text-line mb-3" />
                <p className="font-medium text-ink">No offers yet</p>
                <p className="text-sm text-ink-muted mt-1">Click &ldquo;Add Offer&rdquo; to post your first deal.</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {activeOffers.map((offer) => (
                  <li key={offer.id} className="flex items-center justify-between rounded-xl border border-line px-4 py-3">
                    <div>
                      <p className="font-medium text-sm text-ink">{offer.title}</p>
                      <p className="text-xs text-ink-muted mt-0.5">
                        Valid until: {new Date(offer.validUntil).toLocaleDateString("en-LK")} · Status: {offer.status}
                      </p>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${offer.status === "ACTIVE" ? "bg-green-100 text-green-700" : offer.status === "EXPIRING_SOON" ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-500"}`}>
                      {offer.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
