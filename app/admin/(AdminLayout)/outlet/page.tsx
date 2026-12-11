"use client";

import { useCallback, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSetHeaderContent } from "../../_hooks/useSetHeaderContent";
import { useModulePermissions } from "../../_hooks/useModulePermissions";
import { HeaderTabs } from "../../_components/HeaderTabs";
import { UnauthorizedView } from "../../_components/UnauthorizedView";
import { FX_INVENTORY_MODULE } from "../../_lib/permissions";
// import FranchiseSection from "./_outletComponents/FranchiseSection";
import BranchSection from "./_outletComponents/BranchSection";
import AgentFxInventorySection from "./_outletComponents/AgentFxInventorySection";
import TotalFxInventorySection from "./_outletComponents/TotalFxInventorySection";

const OUTLET_TABS = [
  // { value: "franchise", label: "Franchise" },
  { value: "branches", label: "Branches" },
  { value: "agent-fx-inventory", label: "Agent FX Inventory" },
  { value: "total-fx-inventory", label: "Total FX Inventory" },
] as const;

export type OutletTabId = (typeof OUTLET_TABS)[number]["value"];

export default function OutletPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { canView: canViewOutlet } = useModulePermissions("OUTLET");
  const { canView: canViewFxInventory } = useModulePermissions(FX_INVENTORY_MODULE);

  const visibleTabs = useMemo(
    () =>
      OUTLET_TABS.filter((tab) =>
        tab.value === "branches" ? canViewOutlet : canViewFxInventory
      ),
    [canViewOutlet, canViewFxInventory]
  );

  const tabParam = searchParams.get("tab");
  const activeTab: OutletTabId | undefined =
    visibleTabs.find((tab) => tab.value === tabParam)?.value ?? visibleTabs[0]?.value;

  // Normalise a missing or hidden ?tab= to the first tab the user can see.
  useEffect(() => {
    if (activeTab && tabParam && tabParam !== activeTab) {
      router.replace(`?tab=${activeTab}`);
    }
  }, [tabParam, activeTab, router]);

  const handleTabChange = useCallback(
    (value: string) => {
      if (value === activeTab) return;
      router.push(`?tab=${value}`);
    },
    [activeTab, router]
  );

  const headerContent = useMemo(
    () =>
      activeTab ? (
        <HeaderTabs
          value={activeTab}
          onChange={handleTabChange}
          tabs={[...visibleTabs]}
        />
      ) : null,
    [activeTab, handleTabChange, visibleTabs]
  );

  useSetHeaderContent(headerContent);

  if (!activeTab) {
    return <UnauthorizedView />;
  }

  return (
    <div className="space-y-4 mt-5">
      {/* {activeTab === "franchise" ? <FranchiseSection /> : <BranchSection />} */}
      {activeTab === "branches" && <BranchSection />}
      {activeTab === "agent-fx-inventory" && <AgentFxInventorySection />}
      {activeTab === "total-fx-inventory" && <TotalFxInventorySection />}
    </div>
  );
}
