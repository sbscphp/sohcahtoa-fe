"use client";

import { CreditCard, HandCoins, Hourglass } from "lucide-react";
import StatCard from "@/app/admin/_components/StatCard";

interface Props {
  issued: number;
  collected: number;
  pendingPickUp: number;
}

export function CardStatCards({ issued, collected, pendingPickUp }: Readonly<Props>) {
  return (
    <div className="w-full rounded-xl bg-white p-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="No. of Card Issued"
          value={issued}
          icon={<CreditCard className="h-5 w-5 text-primary-400" />}
          iconBg="bg-orange-100"
        />
        <StatCard
          title="Card Collected"
          value={collected}
          icon={<HandCoins className="h-5 w-5 text-green-600" />}
          iconBg="bg-green-100"
        />
        <StatCard
          title="Pending Pick Up"
          value={pendingPickUp}
          icon={<Hourglass className="h-5 w-5 text-yellow-600" />}
          iconBg="bg-yellow-100"
        />
      </div>
    </div>
  );
}
