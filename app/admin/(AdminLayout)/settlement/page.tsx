"use client";

import { useCallback, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { HeaderTabs } from "../../_components/HeaderTabs";
import { UnauthorizedView } from "../../_components/UnauthorizedView";
import { useModulePermissions } from "../../_hooks/useModulePermissions";
import { useSetHeaderContent } from "../../_hooks/useSetHeaderContent";
import { FX_INVENTORY_MODULE } from "../../_lib/permissions";
import FxInventoryView from "./_components/FxInventoryView";
import SettlementDashboard from "./SettlementDashboard";

const SETTLEMENT_TABS = [
  { value: "overview", label: "Settlement Overview" },
  { value: "fx-inventory", label: "FX Inventory" },
] as const;

export type SettlementTabId = (typeof SETTLEMENT_TABS)[number]["value"];

export default function SettlementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { canView: canViewSettlement } = useModulePermissions("SETTLEMENT");
  const { canView: canViewFxInventory } = useModulePermissions(FX_INVENTORY_MODULE);

  const visibleTabs = useMemo(
    () =>
      SETTLEMENT_TABS.filter((tab) =>
        tab.value === "overview" ? canViewSettlement : canViewFxInventory
      ),
    [canViewSettlement, canViewFxInventory]
  );

  const tabParam = searchParams.get("tab");
  const firstTab = visibleTabs[0]?.value;
  const activeTab: SettlementTabId | undefined =
    visibleTabs.find((tab) => tab.value === tabParam)?.value ?? firstTab;

  useEffect(() => {
    if (activeTab && tabParam !== activeTab) {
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
    <div className="space-y-4">
      {activeTab === "overview" && <SettlementDashboard />}
      {activeTab === "fx-inventory" && <FxInventoryView />}
    </div>
  );
}
